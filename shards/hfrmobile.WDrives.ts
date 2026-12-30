import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('hfrmobile.WDrives', (version) => [
	`https://apps.hfrmobile.com/WDrives/${version}/package.zip`,
]);
