export default defineShard({
	strategy: 'static',
	version: {
		source: 'file',
	},
	urls: [
		{
			url: 'https://cdn.iobit.com/dl/iobituninstaller.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	replace: true,
});
