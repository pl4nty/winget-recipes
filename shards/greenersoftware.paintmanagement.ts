import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('greenersoftware.paintmanagement', (version) => [
	`https://stgreenerreleases.blob.core.windows.net/releases/paintmanagement/${version}/PaintManagement_Desktop_Setup.exe`,
]);
