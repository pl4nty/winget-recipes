import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('Prezi.PreziClassic', (version) => [
	`https://desktopassets.prezi.com/prezi-desktop/win/Releases/PreziClassic_${version}.exe`,
]);
