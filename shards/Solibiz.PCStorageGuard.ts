import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('Solibiz.PCStorageGuard', (version) => [
	`https://solibiz.com/downloads/pc-storage-guard/${version}/PCStorageGuard-Setup-${version}.exe`,
]);
