export default defineShard({
	strategy: 'static',
	version: {
		source: 'file',
	},
	urls: [
		{
			url: 'https://hyperionics.com/downloads/HS9Setup32.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
		{
			url: 'https://hyperionics.com/downloads/HS9Setup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
		{
			url: 'https://hyperionics.com/downloads/Lang/HS9Setup32DE.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
		{
			url: 'https://hyperionics.com/downloads/Lang/HS9SetupDE.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://hyperionics.com/hsdx/changelog.asp',
	},
	state: {
		source: 'value',
		value: '{version}',
	},
});
