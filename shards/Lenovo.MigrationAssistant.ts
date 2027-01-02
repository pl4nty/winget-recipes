import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('Lenovo.MigrationAssistant', (version) => [
	`https://download.lenovo.com/pccbbs/desktop/lma${version.replaceAll('.', '')}.exe`,
]);
