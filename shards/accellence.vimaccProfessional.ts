import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion(
	'accellence.vimaccProfessional',
	(version) => [
		`https://wg.accellence.eu/vimacc/2_2_15/vimaccProfessional_${version}_x64_sign.exe`,
	],
	{ fixed: 3 },
);
