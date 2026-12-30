import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('Zheguisoft.zg_upload', (version) => [
	`https://www.zheguisoft.com/releases/zg_upload-${version}.exe`,
]);
