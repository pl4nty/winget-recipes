import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('xkonglong.gongwen', (version) => [
	`https://gw.xkonglong.com/down/gongwen_v${version.replaceAll('.', '')}.msi`,
]);
