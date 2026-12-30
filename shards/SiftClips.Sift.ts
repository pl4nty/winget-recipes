import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default {
	...nextVersion('SiftClips.Sift', (version) => [
		`https://downloads.siftclips.com/beta/${version}/Sift-${version}-Setup.exe`,
	]),
	releaseNotes: {
		releaseNotesUrl: 'https://siftclips.com/press/sift-clips-{version|.|-}-ai-assistants/',
	},
};
