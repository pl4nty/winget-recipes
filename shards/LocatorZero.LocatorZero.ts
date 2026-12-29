export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://locatorzero.pages.dev/downloads/SHA256SUMS.txt',
		regex: /LocatorZero_(\d+(?:\.\d+)+)_x64-setup\.exe/i,
	},
	urls: ['https://locatorzero.pages.dev/downloads/LocatorZero_{version}_x64-setup.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://github.com/joyfulmake/locatorzero-source/blob/main/CHANGELOG.md',
	},
});
