import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('CAI.CASecureBrowser', (version) => [
	`https://files.portal.cambiumast.com/california/SecureBrowsers/SB2020/CASecureBrowser${version.replace(/\.0$/, '')}-2020-06-17-i686.msi`,
]);
