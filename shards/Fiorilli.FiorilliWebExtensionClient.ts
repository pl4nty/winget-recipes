export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		{
			url: 'https://acessos.fiorilli.com.br/api/instalacao/webextension.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	state: {
		source: 'response-header',
		url: 'https://acessos.fiorilli.com.br/api/instalacao/webextension.exe',
		header: 'content-length',
		method: 'get',
	},
});
