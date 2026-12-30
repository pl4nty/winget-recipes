import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('Tencent.QQPlayer', (version) => [
	`https://dldir1.qq.com/qqyy/pc/QQPlayerSetup${version}.exe`,
]);
