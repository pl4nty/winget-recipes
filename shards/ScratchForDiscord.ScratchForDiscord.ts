export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'androzdev',
		repo: 'scratch-for-discord',
	},
	urls: [
		'https://github.com/androzdev/scratch-for-discord/releases/download/{github.rawTag}/Scratch-For-Discord-Setup-{version}.exe',
	],
});
