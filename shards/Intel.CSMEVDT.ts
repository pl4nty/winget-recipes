import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('Intel.CSMEVDT', (version) => [
	`https://downloadmirror.intel.com/28632/CSME_Version_Detection_Tool_Windows_${version}.zip`,
]);
