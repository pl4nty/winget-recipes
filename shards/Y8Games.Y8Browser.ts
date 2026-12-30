import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('Y8Games.Y8Browser', (version) => [
	`https://storage.y8.com/y8-studio/y8-apps/y8-browser-web-setup-${version}.exe`,
]);
