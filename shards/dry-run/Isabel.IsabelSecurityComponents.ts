import { nextVersion } from '../../scripts/shards-lib/nextVersion';

export default nextVersion('Isabel.IsabelSecurityComponents', (version) => [
	`https://library.isabel.eu/msi/Isabel_Security_x64_EN_${version.replaceAll('.', '')}.msi`,
]);
