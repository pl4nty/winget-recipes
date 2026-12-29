export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'safedep',
		repo: 'pmg',
	},
	urls: [
		'https://github.com/safedep/pmg/releases/download/v{version}/pmg_Windows_x86_64.msi',
	],
});
