import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('Sangoma.Zulu', (version) => [
	`https://zulu-updater.sangoma.com/download/${version}/windows_64/Zulu%20Setup%203.5.2.exe`,
]);
