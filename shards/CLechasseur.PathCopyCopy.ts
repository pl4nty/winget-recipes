export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'clechasseur',
		repo: 'pathcopycopy',
	},
	urls: [
		'https://github.com/clechasseur/pathcopycopy/releases/download/{github.rawTag}/PathCopyCopy{version}.exe',
	],
});
