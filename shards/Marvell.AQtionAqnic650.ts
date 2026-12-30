import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('Marvell.AQtionAqnic650', (version) => [
	`https://www.marvell.com/content/dam/marvell/en/drivers/Marvell_AQtion_Win_v${version.replace(/\.0$/, '')}_09.01.2025.zip`,
]);
