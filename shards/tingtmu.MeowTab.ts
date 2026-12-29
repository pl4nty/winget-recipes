export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tingtmu',
		repo: 'meowtab',
	},
	urls: [
		'https://github.com/tingtmu/meowtab/releases/download/v{version}/meowtab.zip',
	],
});
