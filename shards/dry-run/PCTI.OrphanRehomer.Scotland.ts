export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'display',
	},
	pageMatch: {
		url: 'https://apps.docman.com/',
		regex: /dm(\d+)\.orphan\.rehomer\.msi/i,
	},
	urls: [
		'https://apps.docman.com/external/software/orphandocumentupdate/dm{version}.orphan.rehomer.msi',
	],
});
