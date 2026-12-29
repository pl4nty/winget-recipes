export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'rodolphobrock',
		repo: 'labctl',
	},
	urls: [
		'https://github.com/rodolphobrock/labctl/releases/download/v{version}/labctl_windows_amd64.zip',
		'https://github.com/rodolphobrock/labctl/releases/download/v{version}/labctl_windows_arm64.zip',
	],
});
