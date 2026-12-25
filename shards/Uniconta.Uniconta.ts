export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: [
		{
			url: 'https://www.uniconta.com/download/uniconta-setup-msi/?wpdmdl=17651&masterkey=59ae3221bb580',
			overrides: {
				Architecture: 'x64',
			},
		},
		{
			url: 'https://www.uniconta.com/download/uniconta-setup-msi/?wpdmdl=17651&masterkey=59ae3221bb580',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	state: {
		source: 'response-header',
		url: 'https://www.uniconta.com/download/uniconta-setup-msi/?wpdmdl=17651&masterkey=59ae3221bb580',
		header: 'content-length',
		method: 'get',
	},
	replace: true,
});
