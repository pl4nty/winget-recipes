export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://pdanet.co/a/',
		regex:
			/href="https:\/\/pdanet\.co\/bin\/(?<file>PdaNetA\d+[a-z]*\.exe)">Download Windows client app (?<version>\d+(?:\.\d+)+)<\/a>/i,
	},
	urls: ['https://pdanet.co/bin/{captures.file}'],
	releaseNotes: {
		releaseNotesUrl: 'https://pdanet.co/a/',
	},
});
