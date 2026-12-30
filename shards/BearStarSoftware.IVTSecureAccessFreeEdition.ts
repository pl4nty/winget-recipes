import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('BearStarSoftware.IVTSecureAccessFreeEdition', (version) => [
	`https://www.ivtssh.nl/wp-content/Downloads/IVTFreeEdition-Setup-${version}.exe`,
]);
