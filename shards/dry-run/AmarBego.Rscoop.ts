export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'AmarBego',
		repo: 'Rscoop',
	},
	urls: [
		'https://github.com/AmarBego/Rscoop/releases/download/v{version}/rscoop_{version}_x64_en-US.msi',
	],
});
