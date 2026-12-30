import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('Zheguisoft.zg_pkg', (version) => [
	`https://www.zheguisoft.com/releases/zg_pkg_${version}.exe`,
]);
