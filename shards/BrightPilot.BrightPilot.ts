import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default {
	...nextVersion(
		'BrightPilot.BrightPilot',
		(version) => [`https://download.getbrightpilot.com/BrightPilot-${version}-Setup.exe`],
		{ overrides: { Architecture: 'x64' } },
	),
	releaseNotes: { releaseNotesUrl: 'https://getbrightpilot.com/brightpilot/en/changelog/' },
};
