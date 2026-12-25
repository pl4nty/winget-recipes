export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Blobst',
		repo: 'bVald',
	},
	urls: ['https://github.com/Blobst/bVald/releases/download/{github.rawTag}/bvald.exe'],
});
