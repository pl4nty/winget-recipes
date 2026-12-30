import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('greenersoftware.paintmanagement.scale', (version) => [
	`https://stgreenerreleases.blob.core.windows.net/releases/paintmanagement/${version}/PaintManagement_Scale_Setup.exe`,
]);
