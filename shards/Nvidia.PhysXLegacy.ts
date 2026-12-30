import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('Nvidia.PhysXLegacy', (version) => [
	`https://us.download.nvidia.com/Windows/${version}/PhysX-${version}-SystemSoftware-Legacy.msi`,
]);
