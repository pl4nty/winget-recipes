import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion(
	'accellence.vimaccEnterprise_2215',
	(version) => [`https://wg.accellence.eu/vimacc/2_2_15/vimaccEnterprise_${version}_x64_sign.exe`],
	{ fixed: 3 },
);
