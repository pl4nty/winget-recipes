export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'The-AI-Grid',
		repo: 'grid-cli',
	},
	urls: [
		'https://github.com/The-AI-Grid/grid-cli/releases/download/{github.rawTag}/gridprov_{version}_windows_amd64.zip',
		'https://github.com/The-AI-Grid/grid-cli/releases/download/{github.rawTag}/gridprov_{version}_windows_arm64.zip',
	],
});
