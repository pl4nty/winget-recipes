export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://truehumandesign.se/s_nfopad.php',
		regex: /<b>Version:<\/b>\s*(\d+(?:\.\d+)+)<br/i,
	},
	urls: ['https://truehumandesign.se/dl.php?file=nfopad{version|.|}.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://truehumandesign.se/s_nfopad.php#versionhistory',
	},
});
