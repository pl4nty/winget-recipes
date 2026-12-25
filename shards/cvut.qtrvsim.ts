export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'cvut',
		repo: 'qtrvsim',
	},
	urls: [
		'https://github.com/cvut/qtrvsim/releases/download/{github.rawTag}/qtrvsim-mingw32-v{version}.zip',
	],
});
