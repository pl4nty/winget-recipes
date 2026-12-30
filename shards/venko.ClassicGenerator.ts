import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('venko.ClassicGenerator', (version) => [
	`https://cg.venko.me/pkg/ClassicGenerator-${version}-win.exe`,
]);
