export default defineShard({
	strategy: 'github-release',
	github: {
		owner: '4nrry',
		repo: 'opencherry',
	},
	urls: [
		'https://github.com/4nrry/opencherry/releases/download/{github.rawTag}/OpenCherry_{version}_x64-setup.exe',
	],
});
