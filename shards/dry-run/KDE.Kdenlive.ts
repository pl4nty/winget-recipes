export default defineShard({
	strategy: 'page-match',
	version: '{version}.0',
	pageMatch: {
		url: 'https://kdenlive.org/download/',
		regex: /kdenlive-(\d+(?:\.\d+)+)\.0\.exe/i,
	},
	urls: ['https://download.kde.org/stable/kdenlive/{version}/windows/kdenlive-{version}.0.exe'],
});
