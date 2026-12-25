export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'team-spotube',
		repo: 'spotube',
	},
	urls: [
		'https://github.com/team-spotube/spotube/releases/download/v{version}/Spotube-windows-x86_64-setup.exe',
	],
});
