export default defineShard({
	strategy: 'xml',
	xml: {
		url: 'https://www.nirsoft.net/pad/downtester.xml',
		path: 'XML_DIZ_INFO.0.Program_Info.0.Program_Version.0',
	},
	urls: [
		{
			url: 'https://www.nirsoft.net/utils/downtester_setup.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
		{
			url: 'https://www.nirsoft.net/utils/downtester.zip',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
	replace: true,
});
