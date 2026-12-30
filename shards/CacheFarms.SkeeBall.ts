import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('CacheFarms.SkeeBall', (version) => [
	`https://saskeeballcusdev.blob.core.windows.net/cachefarms/CacheFarms.Skeeball-${version}.zip`,
]);
