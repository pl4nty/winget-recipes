export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://siftclips.com/press/sift-clips-1-0-14-ai-assistants/',
		regex: />Sift\s*Clips\s*(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://downloads.siftclips.com/beta/{version}/Sift-{version}-Setup.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://siftclips.com/press/sift-clips-{version|.|-}-ai-assistants/',
	},
});
