import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('Pexip.Pexip.Service', (version) => [
	`https://static.videxio.net/mmv/prod/mmv-${version}-818003223-win32-ia32.msi`,
]);
