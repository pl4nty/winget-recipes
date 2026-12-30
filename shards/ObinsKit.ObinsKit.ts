import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('ObinsKit.ObinsKit', (version) => [
	`https://annepro.s3.amazonaws.com/ObinsKit_${version}_ia32.exe`,
	`https://annepro.s3.amazonaws.com/ObinsKit_${version}_x64.exe`,
]);
