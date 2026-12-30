import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('Bonnefon.glogg', (version) => [
	`https://glogg.bonnefon.org/files/glogg-v${version}-x86_64-setup.exe`,
]);
