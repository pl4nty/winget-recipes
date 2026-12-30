import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('Wondermove.SkuberPlusClient', (version) => [
	`https://skuberplus-client-downloads.s3.us-east-1.amazonaws.com/SkuberPlusClient-${version}-x64.exe`,
]);
