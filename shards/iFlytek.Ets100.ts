import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('iFlytek.Ets100', (version) => [
	`https://cdnfei.ets100.com/package/EtsSetup${version}.exe`,
]);
