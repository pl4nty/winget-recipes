export default defineShard({
	strategy: 'github-release',
	github: {
		owner: '9001',
		repo: 'copyparty',
	},
	urls: ['https://github.com/9001/copyparty/releases/download/v{version}/copyparty.exe'],
});
