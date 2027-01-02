import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('deviceTRUST.deviceTRUSTClientExtension', (version) => [
	`https://storage.devicetrust.com/client/dtclient-extension-release-${version}.exe`,
]);
