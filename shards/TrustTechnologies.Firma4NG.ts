export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		{
			url: 'https://www.trusttechnologies.it/media/wysiwyg/Documents/firma_digitale/Firma4NG/Firma4NG.zip',
			nestedInstallerMatches: ['Firma4ng_telecom.exe'],
		},
	],
	state: {
		source: 'response-header',
		url: 'https://www.trusttechnologies.it/media/wysiwyg/Documents/firma_digitale/Firma4NG/Firma4NG.zip',
		header: 'etag',
	},
	replace: true,
});
