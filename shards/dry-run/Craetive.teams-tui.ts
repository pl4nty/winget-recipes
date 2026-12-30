export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'craetive-australia',
		repo: 'teams-tui',
	},
	urls: [
		'https://github.com/craetive-australia/teams-tui/releases/download/{github.rawTag}/teams-tui-windows-amd64.exe.zip',
	],
});
