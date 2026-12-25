export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'WFCD',
		repo: 'WFinfo',
	},
	urls: ['https://github.com/WFCD/WFinfo/releases/download/v{version}/WFInfo.zip'],
});
