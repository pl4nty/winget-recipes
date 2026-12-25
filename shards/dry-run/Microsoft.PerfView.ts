export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'microsoft',
		repo: 'perfview',
	},
	urls: ['https://github.com/microsoft/perfview/releases/download/v{version}/PerfView.exe'],
});
