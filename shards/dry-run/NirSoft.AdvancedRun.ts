export default defineShard({
	strategy: 'xml',
	xml: {
		url: 'https://www.nirsoft.net/pad/advancedrun.xml',
		path: 'XML_DIZ_INFO.0.Program_Info.0.Program_Version.0',
	},
	urls: [
		{
			url: 'https://www.nirsoft.net/utils/advancedrun.zip',
			overrides: {
				Architecture: 'x86',
			},
		},
		{
			url: 'https://www.nirsoft.net/utils/advancedrun-x64.zip',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	replace: true,
});
