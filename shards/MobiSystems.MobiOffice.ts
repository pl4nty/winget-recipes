import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('MobiSystems.MobiOffice', (version) => [
	`https://cfg.mobisystems.com/update/com.mobisystems.windows.appx.mobioffice/12.0.18915/full/MobiOffice.Package_${version}_x64.msixbundle`,
]);
