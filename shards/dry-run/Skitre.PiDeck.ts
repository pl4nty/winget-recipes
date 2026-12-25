export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Skitre',
		repo: 'PiCove',
	},
	urls: [
		'https://github.com/Skitre/PiCove/releases/download/v{version}/PiDeck_{version}_x64-setup.exe',
	],
});
