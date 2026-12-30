import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('Zheguisoft.zg-ipchat', (version) => [
	`https://www.zheguisoft.com/releases/zg-ipchat-${version}.exe`,
]);
