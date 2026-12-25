export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'hatoo',
		repo: 'oha',
	},
	urls: ['https://github.com/hatoo/oha/releases/download/v{version}/oha-windows-amd64.exe'],
});
