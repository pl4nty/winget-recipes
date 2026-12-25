export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'uutils',
		repo: 'diffutils',
	},
	urls: [
		'https://github.com/uutils/diffutils/releases/download/{github.rawTag}/diffutils-x86_64-pc-windows-msvc.zip',
	],
});
