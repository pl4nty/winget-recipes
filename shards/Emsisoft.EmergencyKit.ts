export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.emsisoft.com/en/emergency-kit/',
		regex: /Hero__version">\s*Version (?<version>\d+(?:\.\d+)+)/i,
	},
	urls: [
		{
			url: 'https://dl.emsisoft.com/EmsisoftEmergencyKit.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
