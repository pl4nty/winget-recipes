import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('Trados.TradosStudio.2024', (version) => [
	`https://update.sdl.com/packages/Studio18/${version}/TradosStudio2024SR1_${version}.exe`,
]);
