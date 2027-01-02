import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('NoMachine.NoMachine.SmallBusinessCloudServer', (version) => [
	`https://download.nomachine.com/packages/${version.split('.').slice(0, 2).join('.')}-PRODUCTION/Windows/nomachine-small-business-cloud-server_${version}_1_x86.exe`,
	`https://download.nomachine.com/packages/${version.split('.').slice(0, 2).join('.')}-PRODUCTION/Windows/nomachine-small-business-cloud-server_${version}_1_x64.exe`,
]);
