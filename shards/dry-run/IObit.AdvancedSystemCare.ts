export default defineShard({
	strategy: 'static',
	version: {
		source: 'file',
	},
	urls: [
		{
			url: 'https://cdn.iobit.com/dl/advanced-systemcare-setup.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
	replace: true,
});
