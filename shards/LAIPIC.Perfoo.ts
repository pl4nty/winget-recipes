import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('LAIPIC.Perfoo', (version) => [
	`https://resources.laihua.com/lppackage/perfoo_setup_${version}.exe`,
]);
