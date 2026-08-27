#!/usr/bin/env node

import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { basename, join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { spawnSync } from 'node:child_process';

import type { AgentProvider } from './agentAdapter.js';
import { daemonHealth, DEFAULT_DESIGN_SYSTEM, startDaemon, type DaemonHealth } from './daemon.js';
import { DEFAULT_DAEMON_PORT } from './protocol.js';

type Framework = 'vite' | 'next' | 'html';
type CliCommand = 'attach' | 'init' | 'doctor' | 'status' | 'help' | 'version';

interface RuntimeProjectConfig {
  port?: number;
  origins?: string[];
  agent?: AgentProvider;
  model?: string;
}

interface FieldworkProjectConfig extends Record<string, unknown> {
  runtime?: RuntimeProjectConfig;
}

export interface ParsedCliArguments {
  command: CliCommand;
  port?: number;
  root: string;
  origins: string[];
  agent?: AgentProvider;
  model?: string;
  json: boolean;
  skipPermissions: boolean;
}

export interface DoctorResult {
  root: string;
  projectName: string;
  framework: Framework;
  packageFound: boolean;
  configFound: boolean;
  codexInstalled: boolean;
  claudeInstalled: boolean;
  daemon: DaemonHealth | null;
}

const HELP = `
Fieldwork — local visual control surface for coding agents

Usage
  fieldwork init [--root .] [--origin http://localhost:5173]
  fieldwork attach [--root .] [--port 9876] [--agent codex|claude|none]
  fieldwork doctor [--root .] [--port 9876] [--json]
  fieldwork status [--port 9876] [--json]

Commands
  init      Detect the app and create fieldwork.config.json
  attach    Start the local daemon and serve the right-side overlay (default)
  doctor    Check project setup, agent CLIs, and daemon connectivity
  status    Show the currently running local daemon

Options
  --origin <url>                     Browser origin allowed to connect; repeatable
  --model <name>                     Initial model override
  --dangerously-skip-permissions     Let agents edit without their normal guardrails
  --help                             Show this help
  --version                          Show the installed version
`;

function valuesFor(argv: string[], flag: string): string[] {
  const values: string[] = [];
  argv.forEach((value, index) => {
    if (value === flag && argv[index + 1] && !argv[index + 1].startsWith('--')) values.push(argv[index + 1]);
    if (value.startsWith(`${flag}=`)) values.push(value.slice(flag.length + 1));
  });
  return values;
}

function valueFor(argv: string[], flag: string): string | undefined {
  return valuesFor(argv, flag).at(-1);
}

function flag(argv: string[], name: string): boolean {
  return argv.includes(name);
}

function validPort(value: string | number | undefined): number | undefined {
  if (value === undefined || value === '') return undefined;
  const port = Number(value);
  if (!Number.isInteger(port) || port < 1024 || port > 65535) {
    throw new Error(`Invalid port: ${value}. Choose an integer from 1024 to 65535.`);
  }
  return port;
}

function validAgent(value: string | undefined): AgentProvider | undefined {
  if (!value) return undefined;
  if (!['codex', 'claude', 'none'].includes(value)) throw new Error(`Invalid agent: ${value}. Use codex, claude, or none.`);
  return value as AgentProvider;
}

export function parseCliArguments(argv: string[], cwd = process.cwd()): ParsedCliArguments {
  const first = argv.find((value) => !value.startsWith('-'));
  const knownCommands: CliCommand[] = ['attach', 'init', 'doctor', 'status', 'help', 'version'];
  let command: CliCommand = first && knownCommands.includes(first as CliCommand) ? first as CliCommand : 'attach';
  if (flag(argv, '--help') || flag(argv, '-h')) command = 'help';
  if (flag(argv, '--version') || flag(argv, '-v')) command = 'version';
  return {
    command,
    port: validPort(valueFor(argv, '--port')),
    root: resolve(cwd, valueFor(argv, '--root') ?? '.'),
    origins: valuesFor(argv, '--origin'),
    agent: validAgent(valueFor(argv, '--agent')),
    model: valueFor(argv, '--model'),
    json: flag(argv, '--json'),
    skipPermissions: flag(argv, '--dangerously-skip-permissions')
  };
}

function readJson(path: string): Record<string, unknown> | null {
  if (!existsSync(path)) return null;
  try {
    return JSON.parse(readFileSync(path, 'utf8')) as Record<string, unknown>;
  } catch (error) {
    throw new Error(`Could not parse ${path}: ${error instanceof Error ? error.message : String(error)}`);
  }
}

export function detectFramework(root: string): Framework {
  const packageJson = readJson(join(root, 'package.json'));
  const dependencies = {
    ...((packageJson?.dependencies as Record<string, string> | undefined) ?? {}),
    ...((packageJson?.devDependencies as Record<string, string> | undefined) ?? {})
  };
  if (dependencies.next || existsSync(join(root, 'next.config.js')) || existsSync(join(root, 'next.config.mjs'))) return 'next';
  if (dependencies.vite || ['vite.config.ts', 'vite.config.js', 'vite.config.mts', 'vite.config.mjs'].some((name) => existsSync(join(root, name)))) return 'vite';
  return 'html';
}

function loadProjectConfig(root: string): FieldworkProjectConfig {
  return (readJson(join(root, 'fieldwork.config.json')) ?? {}) as FieldworkProjectConfig;
}

export function initializeProject(root: string, origins: string[] = []): { created: boolean; path: string; framework: Framework } {
  const path = join(root, 'fieldwork.config.json');
  const framework = detectFramework(root);
  if (existsSync(path)) return { created: false, path, framework };
  const runtime: RuntimeProjectConfig = {
    port: DEFAULT_DAEMON_PORT,
    origins: origins.length ? origins : ['http://127.0.0.1:5173', 'http://localhost:5173'],
    agent: 'none'
  };
  const config = { ...DEFAULT_DESIGN_SYSTEM, runtime };
  writeFileSync(path, `${JSON.stringify(config, null, 2)}\n`, 'utf8');
  return { created: true, path, framework };
}

function binaryAvailable(binary: string): boolean {
  const result = spawnSync(binary, ['--version'], { encoding: 'utf8', timeout: 2_000, stdio: 'ignore' });
  return result.status === 0;
}

export async function inspectProject(root: string, port = DEFAULT_DAEMON_PORT): Promise<DoctorResult> {
  return {
    root,
    projectName: basename(root),
    framework: detectFramework(root),
    packageFound: existsSync(join(root, 'package.json')),
    configFound: existsSync(join(root, 'fieldwork.config.json')),
    codexInstalled: binaryAvailable(process.env.FIELDWORK_CODEX_BINARY ?? 'codex'),
    claudeInstalled: binaryAvailable(process.env.FIELDWORK_CLAUDE_BINARY ?? 'claude'),
    daemon: await daemonHealth(port)
  };
}

function setupInstructions(framework: Framework, port: number): string {
  if (framework === 'vite') {
    return `Add Fieldwork to vite.config.ts:\n\n  import { fieldwork } from '@kevinliu/fieldwork/vite'\n  plugins: [fieldwork()]\n\nThen run your normal Vite dev command. The dock is injected automatically.`;
  }
  if (framework === 'next') {
    return `Render the client component in your development layout:\n\n  import { FieldworkOverlay } from '@kevinliu/fieldwork/next'\n  <FieldworkOverlay />\n\nRun \`fieldwork attach\` beside your normal Next dev command.`;
  }
  return `Run \`fieldwork attach\`, then add this before </body>:\n\n  <script src="http://127.0.0.1:${port}/overlay.js" defer></script>`;
}

function printDoctor(result: DoctorResult): string {
  const row = (ok: boolean, label: string, detail: string) => `${ok ? '✓' : '·'} ${label.padEnd(16)} ${detail}`;
  return [
    `Fieldwork doctor — ${result.projectName}`,
    '',
    row(result.packageFound, 'Project', result.root),
    row(result.configFound, 'Configuration', result.configFound ? 'fieldwork.config.json' : 'run fieldwork init'),
    row(true, 'Framework', result.framework),
    row(result.codexInstalled, 'Codex', result.codexInstalled ? 'CLI available' : 'not installed'),
    row(result.claudeInstalled, 'Claude Code', result.claudeInstalled ? 'CLI available' : 'not installed'),
    row(Boolean(result.daemon), 'Daemon', result.daemon ? `running for ${result.daemon.projectRoot}` : 'not running'),
    ...(result.daemon ? [row(result.daemon.agentAvailable, 'Active agents', result.daemon.agents.filter((agent) => agent.active && agent.available).map((agent) => `${agent.label} (${agent.model}, ${agent.effort})`).join(', ') || 'none selected')] : [])
  ].join('\n');
}

async function packageVersion(): Promise<string> {
  const packageJson = readJson(resolve(new URL('..', import.meta.url).pathname, 'package.json'));
  return typeof packageJson?.version === 'string' ? packageJson.version : 'unknown';
}

export async function runCli(argv = process.argv.slice(2)): Promise<number> {
  const args = parseCliArguments(argv);
  if (args.command === 'help') {
    console.log(HELP.trim());
    return 0;
  }
  if (args.command === 'version') {
    console.log(await packageVersion());
    return 0;
  }

  const projectConfig = loadProjectConfig(args.root);
  const runtime = projectConfig.runtime ?? {};
  const port = args.port ?? validPort(process.env.FIELDWORK_PORT ?? process.env.DESIGN_IDE_PORT) ?? runtime.port ?? DEFAULT_DAEMON_PORT;

  if (args.command === 'init') {
    const result = initializeProject(args.root, args.origins);
    console.log(`${result.created ? 'Created' : 'Using'} ${result.path}\n\n${setupInstructions(result.framework, port)}\n\nRun \`fieldwork doctor\` to verify local agents.`);
    return 0;
  }
  if (args.command === 'doctor') {
    const result = await inspectProject(args.root, port);
    console.log(args.json ? JSON.stringify(result, null, 2) : printDoctor(result));
    return result.packageFound ? 0 : 1;
  }
  if (args.command === 'status') {
    const health = await daemonHealth(port);
    if (args.json) console.log(JSON.stringify(health ?? { ok: false, port }, null, 2));
    else console.log(health ? `Fieldwork is running on :${port}\nProject: ${health.projectRoot}\nAgents: ${health.agents.filter((agent) => agent.active && agent.available).map((agent) => `${agent.label} · ${agent.model} · ${agent.effort}`).join(', ') || 'none selected'}\nOrigins: ${health.allowedOrigins.join(', ')}` : `No Fieldwork daemon is running on :${port}.`);
    return health ? 0 : 1;
  }

  const configuredOrigins = args.origins.length
    ? args.origins
    : (process.env.FIELDWORK_ORIGIN ? [process.env.FIELDWORK_ORIGIN] : runtime.origins ?? ['http://127.0.0.1:5173', 'http://localhost:5173']);
  const configuredAgent = args.agent ?? validAgent(process.env.FIELDWORK_AGENT ?? process.env.DESIGN_IDE_AGENT) ?? runtime.agent;
  const model = args.model ?? process.env.FIELDWORK_MODEL ?? process.env.DESIGN_IDE_MODEL ?? runtime.model;
  const daemon = await startDaemon({
    port,
    projectRoot: args.root,
    skipPermissions: args.skipPermissions,
    agentProvider: configuredAgent,
    codexModel: model,
    allowedOrigins: configuredOrigins
  });
  console.log(`\nFieldwork attached to ${basename(args.root)}.\n\n${setupInstructions(detectFramework(args.root), daemon.port)}\n\nOpen your localhost app; the right-side dock connects automatically.\nAgents: ${configuredAgent && configuredAgent !== 'none' ? configuredAgent : 'choose available agents in the dock'}\nOrigins: ${configuredOrigins.join(', ')}${args.skipPermissions ? '\nWARNING: agent permission checks are bypassed' : ''}\n`);

  await new Promise<void>((resolveClose) => {
    const close = () => void daemon.close().finally(resolveClose);
    process.once('SIGINT', close);
    process.once('SIGTERM', close);
  });
  return 0;
}

const invokedPath = process.argv[1] ? pathToFileURL(resolve(process.argv[1])).href : '';
if (import.meta.url === invokedPath) {
  runCli().then((code) => { process.exitCode = code; }).catch((error) => {
    console.error(`Fieldwork: ${error instanceof Error ? error.message : String(error)}`);
    process.exitCode = 1;
  });
}
