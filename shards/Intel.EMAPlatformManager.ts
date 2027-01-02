import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('Intel.EMAPlatformManager', (version) => [
	`https://downloadmirror.intel.com/646990/Ema_Install_Package_${version}.exe`,
]);
