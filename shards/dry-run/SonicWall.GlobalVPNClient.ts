import { nextVersion } from '../../scripts/shards-lib/nextVersion';

export default nextVersion('SonicWall.GlobalVPNClient', (version) => [
	`https://software.sonicwall.com/GlobalVPNClient/GVCSetup-Win32_${version}.exe`,
	`https://software.sonicwall.com/GlobalVPNClient/GVCSetup-x64_${version}.exe`,
]);
