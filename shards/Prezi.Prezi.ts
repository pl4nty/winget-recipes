import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('Prezi.Prezi', (version) => [
	`https://desktopassets.prezi.com/pitch/win/releases/Prezi-x64-${version}.exe`,
]);
