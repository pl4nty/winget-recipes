export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'omiq',
		repo: 'rgc-basic',
	},
	urls: ['https://github.com/omiq/rgc-basic/releases/download/v{version}/basic-windows.zip'],
});
