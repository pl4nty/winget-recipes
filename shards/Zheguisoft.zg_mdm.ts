import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('Zheguisoft.zg_mdm', (version) => [
	`https://www.zheguisoft.com/releases/zg_mdm-${version}.exe`,
]);
