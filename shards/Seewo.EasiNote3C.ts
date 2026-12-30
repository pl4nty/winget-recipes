import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('Seewo.EasiNote3C', (version) => [
	`https://e.seewo.com/download/file?code=EasiNote3C&&version=${version}`,
]);
