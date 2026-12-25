export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Krekel81',
		repo: 'Netorizer-Releases',
	},
	urls: [
		'https://github.com/Krekel81/Netorizer-Releases/releases/download/{github.rawTag}/Netorizer.exe',
	],
});
