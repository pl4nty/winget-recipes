import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('Ritlabs.TheBat', (version) => [
	`https://www.ritlabs.com/download/the_bat/nau_thebat_32_${version.replaceAll('.', '-')}.msi`,
	`https://www.ritlabs.com/download/the_bat/nau_thebat_64_${version.replaceAll('.', '-')}.msi`,
]);
