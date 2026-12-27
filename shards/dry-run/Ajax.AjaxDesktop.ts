export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		{
			url: 'https://desktop-app.ajax.systems/app_main/resources/downloads/windows64/AjaxMainSetup64.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
