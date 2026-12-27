export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'vantoan1511',
		repo: 'table-view',
	},
	urls: ['https://github.com/vantoan1511/table-view/releases/download/{github.rawTag}/setup.exe'],
	version: 'vv{version}',
});
