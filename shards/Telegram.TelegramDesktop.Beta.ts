export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'telegramdesktop',
		repo: 'tdesktop',
		method: 'api-list',
		kind: 'prerelease',
	},
	urls: [
		{
			url: 'https://github.com/telegramdesktop/tdesktop/releases/download/{github.rawTag}/td-setup-win-x64-{version}-beta.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
