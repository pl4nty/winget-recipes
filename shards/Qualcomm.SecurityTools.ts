import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('Qualcomm.SecurityTools', (version) => [
	`https://softwarecenter.qualcomm.com/api/download/software/tools/Qualcomm_Security_Tools/All/${version}.0/${version}.zip`,
]);
