import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('RemoveBG.RemoveBG', (version) => [
	`https://storage.googleapis.com/removebg-static/download/removebg-for-windows-${version}.exe`,
]);
