export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'linsmod',
		repo: 'proxied',
	},
	urls: ['https://github.com/linsmod/proxied/releases/download/{github.rawTag}/proxied.exe'],
});
