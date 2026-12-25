export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'irccloud',
		repo: 'irccloud-desktop',
		method: 'api-list',
		kind: 'prerelease',
	},
	urls: [
		{
			url: 'https://github.com/irccloud/irccloud-desktop/releases/download/{github.rawTag}/IRCCloud.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
