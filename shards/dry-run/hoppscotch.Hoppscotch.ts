export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'hoppscotch',
		repo: 'releases',
		method: 'api-list',
		kind: 'all',
	},
	urls: [
		'https://github.com/hoppscotch/releases/releases/download/v{version}/Hoppscotch_win_x64.msi',
	],
});
