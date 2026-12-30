import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('Atlassian.Bitbucket', (version) => [
	`https://product-downloads.atlassian.com/software/stash/downloads/atlassian-bitbucket-${version}-x64.exe`,
]);
