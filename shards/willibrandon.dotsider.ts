export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'willibrandon',
		repo: 'dotsider',
	},
	urls: [
		'https://github.com/willibrandon/dotsider/releases/download/{github.rawTag}/dotsider-win-x64.msi',
		'https://github.com/willibrandon/dotsider/releases/download/{github.rawTag}/dotsider-win-arm64.msi',
	],
});
