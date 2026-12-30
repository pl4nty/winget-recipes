export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'BrianPeek',
		repo: 'nanopad',
	},
	urls: [
		'https://github.com/BrianPeek/nanopad/releases/download/v{version}/Nanopad-{version}-x64.zip',
		'https://github.com/BrianPeek/nanopad/releases/download/v{version}/Nanopad-{version}-arm64.zip',
	],
});
