export default defineShard({
	strategy: 'xml',
	xml: {
		url: 'https://www.nirsoft.net/pad/insideclipboard.xml',
		path: 'XML_DIZ_INFO.0.Program_Info.0.Program_Version.0',
	},
	urls: [
		{
			url: 'https://www.nirsoft.net/utils/insideclipboard.zip',
			overrides: {
				Architecture: 'neutral',
			},
		},
	],
	replace: true,
});
