export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'writingdeveloper',
		repo: 'Notro',
	},
	urls: ['https://github.com/writingdeveloper/Notro/releases/download/v{version}/NotroSetup.exe'],
});
