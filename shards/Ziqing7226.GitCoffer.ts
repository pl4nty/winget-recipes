export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Ziqing7226',
		repo: 'GitCoffer',
	},
	urls: [
		'https://github.com/Ziqing7226/GitCoffer/releases/download/v{version}/gitcoffer-{version}-windows-amd64.zip',
		'https://github.com/Ziqing7226/GitCoffer/releases/download/v{version}/gitcoffer-{version}-windows-arm64.zip',
	],
});
