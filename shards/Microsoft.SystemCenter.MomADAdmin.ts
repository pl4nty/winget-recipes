import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('Microsoft.SystemCenter.MomADAdmin', (version) => [
	`https://download.microsoft.com/download/6314b969-ddb8-42f2-aec0-5c96e8c4630a/SCOM_${version}.zip`,
]);
