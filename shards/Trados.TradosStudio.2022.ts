import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('Trados.TradosStudio.2022', (version) => [
	`https://update.sdl.com/packages/Studio17/${version}/TradosStudio2022SR2_${version}.exe`,
]);
