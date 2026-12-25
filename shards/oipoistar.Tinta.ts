export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'oipoistar',
		repo: 'tinta',
	},
	urls: ['https://github.com/oipoistar/tinta/releases/download/v{version}/tinta.exe'],
});
