import { nextVersion } from '../../scripts/shards-lib/nextVersion';

export default nextVersion('EuropeanCommission.EUROMOD', (version) => [
	`https://euromod-web.jrc.ec.europa.eu/sites/default/files/2026-09/EUROMOD_installer_64bit_v${version}.exe_.zip`,
]);
