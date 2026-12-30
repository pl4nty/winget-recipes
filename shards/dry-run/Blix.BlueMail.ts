import { nextVersion } from '../../scripts/shards-lib/nextVersion';

export default nextVersion('Blix.BlueMail', (version) => [
	`https://download.bluemail.me/BlueMail/BlueMail-${version}.exe`,
]);
