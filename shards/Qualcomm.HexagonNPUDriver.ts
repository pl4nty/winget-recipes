import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('Qualcomm.HexagonNPUDriver', (version) => [
	`https://softwarecenter.qualcomm.com/api/download/software/tools/Qualcomm_HND/Windows/ARM64/${version}/Qualcomm_Hexagon_NPU_Driver-v${version}.zip`,
]);
