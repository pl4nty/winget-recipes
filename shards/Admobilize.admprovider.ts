import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('Admobilize.admprovider', (version) => [
	`https://storage.googleapis.com/win-installers.admobilize.com/admprovider/admprovider-${version}-win32.msi`,
]);
