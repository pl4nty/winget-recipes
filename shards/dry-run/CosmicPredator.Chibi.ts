export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'CosmicPredator',
		repo: 'chibi-cli',
	},
	urls: [
		'https://github.com/CosmicPredator/chibi-cli/releases/download/v{version}/chibi_{version}_windows_arm64.zip',
		'https://github.com/CosmicPredator/chibi-cli/releases/download/v{version}/chibi_{version}_windows_amd64.zip',
	],
});
