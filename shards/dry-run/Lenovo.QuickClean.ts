import { nextVersion } from '../../scripts/shards-lib/nextVersion';

export default nextVersion('Lenovo.QuickClean', (version) => [
	`https://download.lenovo.com/pccbbs/mobiles/lenovo_quick_clean_${version}.exe`,
]);
