export default defineShard({
	strategy: 'static',
	version: {
		source: 'file',
	},
	urls: [
		{
			url: 'https://cdn.iobit.com/dl/driver_booster_setup.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
	replace: true,
});
