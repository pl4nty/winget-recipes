import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default {
	...nextVersion(
		'accellence.vimaccEnterprise',
		(version) => [
			`https://wg.accellence.eu/vimacc/2_2_15/vimaccEnterprise_${version}_x64__noSDSRC_sign.exe`,
		],
		{ fixed: 3 },
	),
	releaseNotes: {
		releaseNotesUrl: 'https://wg.accellence.eu/vimacc/2_2_15/vimacc2.2.15_ReleaseNotes.txt',
	},
};
