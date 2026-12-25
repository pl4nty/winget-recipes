export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Cosmoboyn',
		repo: 'AdminPRO',
		method: 'api-sort',
	},
	urls: [
		{
			url: 'https://github.com/Cosmoboyn/AdminPRO/releases/download/{github.rawTag}/AdminPRO_Setup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
