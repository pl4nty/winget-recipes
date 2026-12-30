import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('MeshIntelligentTechnologies.PiecesCLI', (version) => [
	`https://storage.googleapis.com/app-releases-production/pieces_cli/winget/pieces-cli-win_x86_64-${version}.zip`,
]);
