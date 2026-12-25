export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'xwartz',
		repo: 'PupaFM',
	},
	urls: [
		'https://github.com/xwartz/PupaFM/releases/download/{github.rawTag}/PupaFM.Setup.{version}.exe',
	],
});
