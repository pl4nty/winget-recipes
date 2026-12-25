export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'gedejong',
		repo: 'auto-rotate',
	},
	urls: [
		'https://github.com/gedejong/auto-rotate/releases/download/v{version}/Auto-Rotate-{version}.msi',
	],
});
