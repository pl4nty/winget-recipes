import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('Intel.OneAPI.HPCToolkit', (version) => [
	`https://registrationcenter-download.intel.com/akdlm/IRC_NAS/77bf3a15-a766-4619-91b4-1011badc4a36/intel-oneapi-hpc-toolkit-${version}_offline.exe`,
]);
