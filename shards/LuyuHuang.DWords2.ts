export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'luyuhuang',
		repo: 'DWords2',
	},
	urls: [
		'https://github.com/luyuhuang/DWords2/releases/download/{github.rawTag}/DWords.Setup.{version}.exe',
	],
});
