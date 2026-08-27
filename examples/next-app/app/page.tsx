import { FIELDWORK_CAPABILITIES } from '@kevinliu/fieldwork/capabilities';
import { SiteExperience, type ShowcaseCapability } from '@/components/SiteExperience';

export default function Home() {
  const capabilities: ShowcaseCapability[] = FIELDWORK_CAPABILITIES.map((capability) => ({
    id: capability.id,
    name: capability.name,
    stage: capability.stage,
    status: capability.status,
    invocation: capability.invocation,
    description: capability.description,
    outputs: capability.outputs
  }));

  return <SiteExperience capabilities={capabilities} />;
}
