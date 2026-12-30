export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://pohlcon.com/de-de/downloads',
		regex: /SOF_PRO_FERBOX-DESIGN_%(\d+)SALL_%23AING\.zip/i,
	},
	urls: [
		'https://pohlcon.com/fileadmin/crossbase/SOF/PRO/SOF_PRO_FERBOX-DESIGN_%{version}SALL_%{version}AING.zip',
	],
});
