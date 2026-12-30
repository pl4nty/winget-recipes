import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('Kingston.SSDManager', (version) => [
	`https://media.kingston.com/support/downloads/KSM_setup_${version}.exe`,
]);
