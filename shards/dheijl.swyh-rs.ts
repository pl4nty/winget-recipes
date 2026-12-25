export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'dheijl',
		repo: 'swyh-rs',
	},
	urls: ['https://github.com/dheijl/swyh-rs/releases/download/{github.rawTag}/Setup-swyh-rs.zip'],
});
