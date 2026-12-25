export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Foolsgolds',
		repo: 'muu',
	},
	urls: ['https://github.com/Foolsgolds/muu/releases/download/{github.rawTag}/Muu.exe'],
});
