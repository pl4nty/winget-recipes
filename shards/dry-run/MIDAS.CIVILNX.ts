import { nextVersion } from '../../scripts/shards-lib/nextVersion';

export default nextVersion('MIDAS.CIVILNX', (version) => [
	`https://patch.midasit.com/00_mods/en/01_program/CIVIL_NX/Install/v${version.replaceAll('.', '')}/MEC/CIVIL_NX_US_${version.replaceAll('.', '')}_20261028_HyperS_MSI.zip`,
]);
