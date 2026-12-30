import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('SebastianFelling.ToughCookies', (version) => [
	`https://downloads.toughcookies.net/v${version}/Tough-Cookies-Setup-${version}.exe`,
]);
