export default defineShard({
	strategy: 'xml',
	xml: {
		url: 'https://www.nirsoft.net/pad/installeddriverslist.xml',
		path: 'XML_DIZ_INFO.0.Program_Info.0.Program_Version.0',
	},
	urls: [
		'https://www.nirsoft.net/utils/installeddriverslist-x64.zip',
		{
			url: 'https://www.nirsoft.net/utils/installeddriverslist.zip',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
	replace: true,
});
