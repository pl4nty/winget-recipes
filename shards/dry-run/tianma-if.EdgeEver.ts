export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tianma-if',
		repo: 'edgeever',
	},
	urls: [
		'https://github.com/tianma-if/edgeever/releases/download/v{version}/EdgeEver-{version}-windows-x64.exe',
	],
});
