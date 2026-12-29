export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'otdeck',
		repo: 'releases',
		method: 'api-latest',
	},
	urls: [
		'https://github.com/otdeck/releases/releases/download/v{version}/OTDeck-{version}-x64-setup.exe',
		'https://github.com/otdeck/releases/releases/download/v{version}/OTDeck-{version}-arm64-setup.exe',
	],
});
