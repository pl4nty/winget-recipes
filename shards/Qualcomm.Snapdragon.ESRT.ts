import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('Qualcomm.Snapdragon.ESRT', (version) => [
	`https://softwarecenter.qualcomm.com/api/download/software/tools/Snapdragon_ESRT/Windows/${version}.0/SnapdragonEnterpriseSoftwareReadinessTool.zip`,
]);
