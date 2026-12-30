import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('Ares.Ares', (version) => [
	`https://amzn-s3-ares-ins.s3.sa-east-1.amazonaws.com/ares-${version}-x86_64.msi`,
]);
