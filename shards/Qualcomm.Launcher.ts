import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('Qualcomm.Launcher', (version) => [
	`https://softwarecenter.qualcomm.com/api/download/software/tools/Qualcomm_Launcher/Windows/${version}.0/Qualcomm_Launcher.${version}.0.Windows-AnyCPU.exe`,
]);
