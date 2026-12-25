export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'volta-cli',
		repo: 'volta',
	},
	urls: [
		'https://github.com/volta-cli/volta/releases/download/v{version}/volta-{version}-windows-x86_64.msi',
		'https://github.com/volta-cli/volta/releases/download/v{version}/volta-{version}-windows-arm64.msi',
	],
});
