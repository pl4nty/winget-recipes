export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'KushChandak',
		repo: 'jumpboot',
	},
	urls: ['https://github.com/KushChandak/jumpboot/releases/download/{github.rawTag}/jumpboot.zip'],
});
