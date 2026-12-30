import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('Educator.Engine', (version) => [
	`https://jlsms-downloads.s3.ap-northeast-1.amazonaws.com/Educator.Engine.Production-${version}-x64.msi`,
]);
