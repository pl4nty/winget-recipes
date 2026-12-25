export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: [
		{
			url: 'https://coenfin.nl/bestanden/software/PDFinvoice2UBLsetup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
