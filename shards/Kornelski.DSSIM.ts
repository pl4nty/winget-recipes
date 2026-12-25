export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'kornelski',
		repo: 'dssim',
	},
	urls: [
		'https://github.com/kornelski/dssim/releases/download/{github.rawTag}/dssim-{version}.zip',
	],
});
