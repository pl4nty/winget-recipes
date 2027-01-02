import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('Intel.OneAPI.BaseToolkit', (version) => [
	`https://registrationcenter-download.intel.com/akdlm/IRC_NAS/e5785fb3-b5a7-4b97-89bc-918adab1f77d/intel-oneapi-base-toolkit-${version}_offline.exe`,
]);
