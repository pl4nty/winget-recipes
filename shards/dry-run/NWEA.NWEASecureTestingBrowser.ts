import { nextVersion } from '../../scripts/shards-lib/nextVersion';

export default nextVersion('NWEA.NWEASecureTestingBrowser', (version) => [
	`https://cdn.nwea.org/download/Setup_Lockdown_Browser-${version}_PROD.exe`,
]);
