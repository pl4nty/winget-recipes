export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.poweriso.com/tutorials/history.htm',
		regex: /<b>PowerISO (?<version>(?<major>\d+)\.\d+(?:\.\d+)?)<\/b>/i,
	},
	version: '{version}.0.0',
	urls: [
		{
			url: 'https://www.poweriso.com/PowerISO{captures.major}.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
		{
			url: 'https://www.poweriso.com/PowerISO{captures.major}-x64.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
		{
			url: 'https://www.poweriso.com/arm64_poweriso_setup.exe',
			overrides: {
				Architecture: 'arm64',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.poweriso.com/tutorials/history.htm',
	},
	replace: true,
});
