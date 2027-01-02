import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('CompuBench.GFXBench', (version) => [
	`https://gfxbench.com/download/GFXBench-${version}-x64.exe`,
]);
