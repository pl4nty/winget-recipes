import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('Algoryx.Algodoo', (version) => [
	`https://www.algodoo.com/download/Algodoo_${version.replaceAll('.', '_')}-x64.exe`,
]);
