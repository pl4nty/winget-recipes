import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('Line6.Line6Central', (version) => [
	`https://l6c-acdn2.line6.net/media/software/12401/Line6CentralInstaller${version}.exe`,
]);
