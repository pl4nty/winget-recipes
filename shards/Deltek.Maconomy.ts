import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('Deltek.Maconomy', (version) => [
	`https://helpdesk.next15.com/downloads/Maconomy${version.replaceAll('.', '')}.msi`,
]);
