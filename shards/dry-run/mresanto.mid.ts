export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mresanto',
		repo: 'mid',
	},
	urls: ['https://github.com/mresanto/mid/releases/download/{github.rawTag}/mid_msvc.exe'],
});
