export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.eassos.com/cute-recovery-free.php',
		regex: /(?<version>\d+\.\d+\.\d+)\.(?<build>\d+) updated on/i,
	},
	urls: [
		{
			url: 'https://download.eassos.com/CRFreeSetup{version|.|}{captures.build}_eng.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
