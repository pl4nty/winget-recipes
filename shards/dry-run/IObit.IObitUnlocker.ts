export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		{
			url: 'https://cdn.iobit.com/dl/unlocker-setup.exe',
			overrides: {
				Architecture: 'neutral',
			},
		},
	],
	replace: true,
});
