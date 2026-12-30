import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('Prezi.PreziVideo', (version) => [
	`https://desktopassets.prezi.com/cast/win/releases/Prezi.Video.Web-Installer-x64-${version}.exe`,
]);
