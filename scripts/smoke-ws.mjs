// WS smoke test: hello -> capture-version -> versions -> agent-message stream.
import WebSocket from 'ws';

const ws = new WebSocket('ws://localhost:9876/ws');
const tinyPng =
  'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==';

let phase = 'hello';
const timeout = setTimeout(() => {
  console.error('TIMEOUT in phase', phase);
  process.exit(1);
}, 120_000);

ws.on('open', () => console.log('[open]'));
ws.on('message', (raw) => {
  const msg = JSON.parse(raw.toString());
  if (msg.type === 'agent-chunk') {
    process.stdout.write(msg.content);
    return;
  }
  console.log(`\n[recv] ${msg.type}`, msg.type === 'versions' ? `${msg.versions.length} versions` : msg.version?.id ?? msg.sessionId ?? msg.message ?? '');

  if (msg.type === 'hello') {
    console.log('  agentAvailable:', msg.agentAvailable);
    phase = 'capture';
    ws.send(JSON.stringify({ type: 'capture-version', name: 'smoke', url: 'http://localhost:5199/', screenshot: tinyPng }));
  }
  if (msg.type === 'version-saved') {
    phase = 'agent';
    console.log('  version saved, now asking agent...');
    ws.send(
      JSON.stringify({
        type: 'agent-message',
        content: 'Reply with exactly the word PONG and nothing else.',
        context: { url: 'http://localhost:5199/' }
      })
    );
  }
  if (msg.type === 'agent-done') {
    console.log('\n[done] final:', JSON.stringify(msg.content.slice(0, 100)), 'session:', msg.sessionId);
    clearTimeout(timeout);
    ws.close();
    process.exit(0);
  }
  if (msg.type === 'agent-error') {
    console.error('AGENT ERROR:', msg.message);
    clearTimeout(timeout);
    process.exit(1);
  }
});
ws.on('error', (e) => {
  console.error('WS error', e.message);
  process.exit(1);
});
