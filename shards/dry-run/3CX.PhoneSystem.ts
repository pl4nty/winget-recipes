export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		{
			url: 'https://downloads-global.3cx.com/downloads/3CXPhoneSystem20.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
