import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('KVS.QUICKSURFACE', (version) => [
	`https://www.quicksurface.com/download/qs/QSSetup_x64_${version.replaceAll('.', '')}.msi`,
]);
