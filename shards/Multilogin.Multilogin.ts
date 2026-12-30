import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('Multilogin.Multilogin', (version) => [
	`https://cdn-download.multiloginapp.com/multilogin/${version}/multilogin-${version}-2-windows_x86_64_setup.exe`,
]);
