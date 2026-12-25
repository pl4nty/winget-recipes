export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'team-ide',
		repo: 'teamide',
	},
	urls: [
		'https://github.com/team-ide/teamide/releases/download/v{version}/TeamIDE-win-{version}.exe',
	],
});
