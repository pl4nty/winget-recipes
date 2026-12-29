export default defineShard({
	strategy: 'page-match',
	version: '{version}.0',
	pageMatch: {
		url: 'https://krita.org/en/download/',
		regex: /(\d+(?:\.\d+)+)\/krita-x64-\d+(?:\.\d+)+-setup\.exe/i,
	},
	urls: ['https://download.kde.org/stable/krita/{version}/krita-x64-{version}-setup.exe'],
});
