export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tecwindow',
		repo: 'albayan',
	},
	urls: ['https://github.com/tecwindow/albayan/releases/download/{version}/AlbayanV{version}.exe'],
});
