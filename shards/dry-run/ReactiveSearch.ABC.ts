export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'appbaseio',
		repo: 'abc',
	},
	urls: ['https://github.com/appbaseio/abc/releases/download/{version}/abc-windows-{version}.zip'],
});
