export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'display',
	},
	pageMatch: {
		url: 'https://altstore.io/altserver/sparkle-windows.xml',
		regex: /(\d+(?:[._]\d+)+)\.msi/i,
	},
	urls: ['https://cdn.altstore.io/file/altstore/altserver-windows/{version}.msi'],
});
