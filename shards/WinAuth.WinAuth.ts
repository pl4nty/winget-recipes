export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'winauth',
		repo: 'winauth',
		method: 'api-sort',
		kind: 'all',
	},
	urls: [
		{
			url: 'https://github.com/winauth/winauth/releases/download/{github.rawTag}/WinAuth-{version}.zip',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
});
