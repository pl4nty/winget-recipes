export default defineShard({
	strategy: 'xml',
	xml: {
		url: 'https://www.nirsoft.net/pad/nk2edit.xml',
		path: 'XML_DIZ_INFO.0.Program_Info.0.Program_Version.0',
	},
	urls: [
		{
			url: 'https://www.nirsoft.net/utils/nk2edit_setup.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
		{
			url: 'https://www.nirsoft.net/utils/nk2edit.zip',
			overrides: {
				Architecture: 'x86',
			},
		},
		'https://www.nirsoft.net/utils/nk2edit-x64.zip',
		{
			url: 'https://www.nirsoft.net/utils/nk2edit-32-64.zip',
			overrides: {
				Architecture: 'neutral',
			},
		},
	],
	replace: true,
});
