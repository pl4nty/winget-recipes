export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://tetr.io/about/desktop/',
		regex: /builds\/(\d+)\/TETR\.IO Setup\.exe/i,
	},
	version: '{version}.0.0',
	urls: ['https://tetr.io/about/desktop/builds/{version}/TETR.IO%20Setup.exe'],
});
