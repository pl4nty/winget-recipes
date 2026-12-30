import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('Zheguisoft.zg-zsso', (version) => [
	`https://www.zheguisoft.com/releases/zg-zsso-${version}.exe.exe`,
]);
