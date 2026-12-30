import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('Versa.MagiCut', (version) => [
	`https://versa-static.oss-cn-shanghai.aliyuncs.com/pc/release/不咕剪辑专业版${version.replaceAll('.', '_')}.exe`,
]);
