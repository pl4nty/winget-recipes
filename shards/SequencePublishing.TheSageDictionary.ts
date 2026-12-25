export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://www.sequencepublishing.com/cgi-bin/download.cgi?thesage'],
		regex: /\/TheSage_Setup_(?<version>\d+(?:-\d+)+)\.exe$/i,
	},
	version: '{version|-|.}',
	releaseNotes: {
		releaseNotesUrl: 'https://sequencepublishing.com/1/thesage/thesage.html',
	},
});
