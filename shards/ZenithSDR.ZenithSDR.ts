import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('ZenithSDR.ZenithSDR', (version) => [
	`https://zenithsdr.tech/downloads/ZenithSDR_Setup_${version}.exe`,
]);
