export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://dinaupcdn.com/dl/latest/version.txt',
		regex: /^\s*(\d+(?:\.\d+)+)\s*$/i,
	},
	version: '{version}.0',
	urls: ['https://dinaupcdn.com/dl/v{version}/DinaupLauncher.exe'],
});
