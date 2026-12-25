export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'stanize',
		repo: 'QIT',
	},
	urls: [
		{
			url: 'https://github.com/stanize/QIT/releases/download/{github.rawTag}/Qit-{version}-Setup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
