import { nextVersion } from '../../scripts/shards-lib/nextVersion';

export default nextVersion('RemoteUtilities.Server', (version) => [
	`https://www.remoteutilities.com/download/server-${version}.exe`,
]);
