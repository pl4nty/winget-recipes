import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('i3-Technologies.i3ALLSYNC.3', (version) => [
	`https://www.i3-technologies.com/media/tvpnmfdp/i3allsync_${version.replaceAll('.', '')}.msi`,
]);
