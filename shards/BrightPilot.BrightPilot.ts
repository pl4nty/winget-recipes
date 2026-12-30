import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default {
	...nextVersion('BrightPilot.BrightPilot', (version) => [
		`https://download.getbrightpilot.com/BrightPilot-${version}-Setup.exe`,
	]),
	releaseNotes: { releaseNotesUrl: 'https://getbrightpilot.com/brightpilot/en/changelog/' },
};
