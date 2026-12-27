export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		{
			url: 'https://desktop-app.ajax.systems/app/resources/downloads/windows64/AjaxSetup64.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
