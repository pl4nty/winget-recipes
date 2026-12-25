export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'microsoft',
		repo: 'pict',
	},
	version: '{version}.0',
	urls: ['https://github.com/microsoft/pict/releases/download/v{version}/pict.exe'],
});
