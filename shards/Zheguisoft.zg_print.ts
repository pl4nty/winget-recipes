import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('Zheguisoft.zg_print', (version) => [
	`https://www.zheguisoft.com/releases/zg_print-${version}.exe`,
]);
