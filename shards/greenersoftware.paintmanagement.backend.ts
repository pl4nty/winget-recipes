import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('greenersoftware.paintmanagement.backend', (version) => [
	`https://stgreenerreleases.blob.core.windows.net/releases/paintmanagement/backend/${version}/PaintManagement_Backend_Setup.exe`,
]);
