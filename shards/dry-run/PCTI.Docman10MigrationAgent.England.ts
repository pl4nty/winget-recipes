export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'display',
	},
	pageMatch: {
		url: 'https://apps.docman.com/',
		regex: /PCTI%(\d+)Docman10%20Migration%20Agent%20eng\.msi/i,
	},
	urls: [
		'https://apps.docman.com/external/software/migration/PCTI%{version}Docman10%{version}Migration%{version}Agent%{version}eng.msi',
	],
});
