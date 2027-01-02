import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('MobiSystems.MobiDrive', (version) => [
	`https://cfg.mobisystems.com/update/com.mobisystems.windows.appx.mobidrive/4.3.16159/full/MobiDrive.Package_${version}_x64.msix`,
]);
