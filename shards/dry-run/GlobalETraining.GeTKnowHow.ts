export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'display',
	},
	pageMatch: {
		url: 'https://www.globaletraining.ca/autodesk-plugin/',
		regex: /GeT%(\d+)Know-How%20Setup\.msi/i,
	},
	urls: [
		'https://getplugins.blob.core.windows.net/plugin-download/GeT%{version}Know-How%{version}Setup.msi',
	],
});
