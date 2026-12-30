import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('Iconscout.Iconscout', (version) => [
	`https://iconscout.com/download/v${version}/Iconscout-${version}.Setup.exe`,
]);
