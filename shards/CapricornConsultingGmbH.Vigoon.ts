import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('CapricornConsultingGmbH.Vigoon', (version) => [
	`https://it-perspective.de/downloads/vigoon/vigoon_setup_${version.replaceAll('.', '_')}.msi`,
]);
