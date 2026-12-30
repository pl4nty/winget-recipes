import { nextVersion } from '../../scripts/shards-lib/nextVersion';

export default nextVersion(
	'ValentinSoftware.PVSOL.Premium.2025',
	(version) => [
		`https://downloads.valentin.de/pvsol/setup_pvsolpremium_${version.replace('.', '_')}.exe`,
	],
	{ fixed: 1 },
);
