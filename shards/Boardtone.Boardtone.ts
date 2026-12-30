import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('Boardtone.Boardtone', (version) => [
	`https://boardtone.com/download/Boardtone-Setup-${version}.exe`,
]);
