import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('AsiasoftOnline.PlayparkDownloader', (version) => [
	`http://download.playpark.net/PlayparkDownloader_v${version}.1.msi`,
]);
