import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('Intel.IntelExtremeTuningUtility', (version) => [
	`https://downloadmirror.intel.com/873886/XTUSetup_${version}.exe`,
]);
