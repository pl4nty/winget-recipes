import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('HideMyShare.HideMyShare', (version) => [
	`https://dl.hidemyshare.site/HideMyShare-Setup-${version}.exe`,
]);
