import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('theAzurian.Bookmarkr', (version) => [
	`https://bookmarkr.blob.core.windows.net/releases/${version.replace(/\.0$/, '')}/bookmarkr.exe`,
]);
