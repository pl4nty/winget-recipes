export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'apple',
		repo: 'pkl',
	},
	urls: ['https://github.com/apple/pkl/releases/download/{version}/pkl-windows-amd64.exe'],
});
