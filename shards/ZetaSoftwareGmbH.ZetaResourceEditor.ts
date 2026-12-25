export default defineShard({
	strategy: 'static',
	version: {
		source: 'file',
	},
	urls: [
		{
			url: 'https://www.zeta-resource-editor.com/zetaresourceeditor-setup.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
	state: {
		source: 'response-header',
		url: 'https://www.zeta-resource-editor.com/zetaresourceeditor-setup.exe',
		header: 'last-modified',
		method: 'get',
	},
	replace: true,
});
