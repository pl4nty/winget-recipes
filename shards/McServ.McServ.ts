export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'DRSchlaubi',
		repo: 'mcserv',
	},
	urls: [
		'https://github.com/DRSchlaubi/mcserv/releases/download/{github.rawTag}/mcserv-{version}.msi',
	],
});
