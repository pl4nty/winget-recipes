export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'epmpub',
		repo: 'fswt',
	},
	version: {
		source: 'file',
	},
	urls: ['https://github.com/epmpub/fswt/releases/download/{github.rawTag}/fswt.exe'],
	state: {
		source: 'value',
		value: '{github.rawTag}',
	},
});
