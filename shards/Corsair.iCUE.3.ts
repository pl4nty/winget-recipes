import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion(
	'Corsair.iCUE.3',
	(version) => [`https://downloads.corsair.com/Files/CUE/iCUESetup_${version}_release.msi`],
	{ fixed: 1 },
);
