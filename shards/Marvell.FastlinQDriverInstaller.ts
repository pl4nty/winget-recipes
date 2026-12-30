import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('Marvell.FastlinQDriverInstaller', (version) => [
	`https://www.marvell.com/content/dam/marvell/en/drivers/marvell/34xx-84xx-578xx-driver-installer-for-windows-${version.replaceAll('.', '-')}/WindowsDriverInstaller_34xx_84xx_${version}.zip`,
]);
