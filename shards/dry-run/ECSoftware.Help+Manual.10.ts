export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.helpandmanual.com/download/hmsetup.xml',
		regex: /<Program_Version>(10(?:\.\d+)+)</,
	},
	urls: [
		'https://www.helpandmanual.com/download/help-and-manual-setup-v{version|.|}.exe',
		'https://www.helpandmanual.com/download/help-and-manual-setup-v{version|.|}.msi',
	],
});
