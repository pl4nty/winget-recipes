import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('yomail.yomail', (version) => [
	`https://sm.myapp.com/original/Office/YoMailSetup-${version}.exe`,
]);
