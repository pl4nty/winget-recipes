import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('SEA.OssAccess', (version) => [
	`https://www.sea.ch/seaeasy/access/update/SeaOssAccess/OssAccess_Signed_${version}.0_x64.msix`,
]);
