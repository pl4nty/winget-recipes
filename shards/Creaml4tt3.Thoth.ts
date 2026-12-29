export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://thothnotes.com/',
		regex: /v(\d+(?:\.\d+)+)\/Thoth_\d+(?:\.\d+)+_x64-setup\.exe/i,
	},
	urls: ['https://download.thothnotes.com/v{version}/Thoth_{version}_x64-setup.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://thothnotes.com/changelog/#v{version|.|-}',
	},
});
