import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('Anim8or.Anim8or', (version) => [
	`https://anim8or.com/download/files/animv${version.replaceAll('.', '')}.zip`,
]);
