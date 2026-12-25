export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'zenogrid-law80',
		repo: 'lorelens',
	},
	urls: [
		'https://github.com/zenogrid-law80/lorelens/releases/download/v{version}/LoreLens-{version}.msi',
	],
});
