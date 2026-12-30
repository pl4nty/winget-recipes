import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('Lenovo.ThinInstaller', (version) => [
	`https://download.lenovo.com/pccbbs/thinkvantage_en/lenovo_thininstaller_${version}.exe`,
]);
