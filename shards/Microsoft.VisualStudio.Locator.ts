export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'microsoft',
		repo: 'vswhere',
	},
	urls: ['https://github.com/microsoft/vswhere/releases/download/{version}/vswhere.exe'],
});
