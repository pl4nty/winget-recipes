import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('Shure.UpdateUtility', (version) => [
	`https://content-files.shure.com/Software/shure-update-utility/${version.replaceAll('.', '-')}/Shure-Update-Utility-win-${version}.exe`,
]);
