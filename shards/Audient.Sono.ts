import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('Audient.Sono', (version) => [
	`https://d9w4fhj63j193.cloudfront.net/2021/Sono/1.%20Drivers/Sono-v${version.replace(/\.0$/, '')}a.exe`,
]);
