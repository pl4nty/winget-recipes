export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'benbuck',
		repo: 'rbtray',
	},
	urls: [
		'https://github.com/benbuck/rbtray/releases/download/{github.rawTag}/x64.zip',
		'https://github.com/benbuck/rbtray/releases/download/{github.rawTag}/x86.zip',
	],
});
