import { nextVersion } from '../../scripts/shards-lib/nextVersion';

export default nextVersion('SonicWall.ConnectTunnel', (version) => [
	`https://software.sonicwall.com/CT-NX-VPNClients/CT-${version.split('.').slice(0, 3).join('.')}/ConnectTunnel_x86-${version}.exe`,
	`https://software.sonicwall.com/CT-NX-VPNClients/CT-${version.split('.').slice(0, 3).join('.')}/ConnectTunnel_x64-${version}.exe`,
	`https://software.sonicwall.com/CT-NX-VPNClients/CT-${version.split('.').slice(0, 3).join('.')}/ConnectTunnel_arm64-${version}.exe`,
]);
