export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ahmedthebest31',
		repo: 'ImageType',
	},
	urls: [
		'https://github.com/ahmedthebest31/ImageType/releases/download/{github.rawTag}/ImageType_Setup.exe',
	],
});
