export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'zoidsh',
		repo: 'meru',
	},
	urls: ['https://github.com/zoidsh/meru/releases/download/v{version}/Meru-Setup-{version}.exe'],
});
