import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('PilotEdge.MSFSclient', (version) => [
	`https://assets.pilotedge.net/clients/msfs/PilotEdgePilotClient-Setup-${version}.exe`,
]);
