import { nextVersion } from '../../scripts/shards-lib/nextVersion';

export default nextVersion('SonicWall.NetExtender', (version) => [
	`https://software.sonicwall.com/NetExtender/NetExtender-x86-${version}.msi`,
	`https://software.sonicwall.com/NetExtender/NetExtender-x64-${version}.msi`,
	`https://software.sonicwall.com/NetExtender/NetExtender-arm64-${version}.msi`,
	`https://software.sonicwall.com/NetExtender/NXSetupU-x86-${version}.exe`,
	`https://software.sonicwall.com/NetExtender/NXSetupU-x64-${version}.exe`,
]);
