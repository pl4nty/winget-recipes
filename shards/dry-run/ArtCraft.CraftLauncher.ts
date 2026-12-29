export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'storytold',
		repo: 'craft-launcher',
	},
	urls: [
		'https://github.com/storytold/craft-launcher/releases/download/v{version}/artcraft-launcher-{version}-windows-x64.msi',
		'https://github.com/storytold/craft-launcher/releases/download/v{version}/artcraft-launcher-{version}-windows-arm64.msi',
	],
});
