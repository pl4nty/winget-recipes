export default defineShard({
	strategy: 'xml',
	xml: {
		url: 'https://www.nirsoft.net/pad/shexview.xml',
		path: 'XML_DIZ_INFO.0.Program_Info.0.Program_Version.0',
	},
	urls: [
		'https://www.nirsoft.net/utils/shexview_setup.exe',
		{
			url: 'https://www.nirsoft.net/utils/shexview.zip',
			overrides: {
				Architecture: 'x86',
			},
		},
		'https://www.nirsoft.net/utils/shexview-x64.zip',
	],
	replace: true,
});
