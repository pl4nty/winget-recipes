export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://spatie.be/products/ray/v3/download/windows/latest'],
		regex: /\/ray-(\d+(?:\.\d+)+)-latest-win32-x64-setup\.exe$/i,
	},
	releaseNotes: {
		releaseNotesUrl: 'https://myray.app/changelog',
	},
});
