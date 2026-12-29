export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'SRathinaGiri',
		repo: 'AutoFlowMate',
	},
	urls: [
		'https://github.com/SRathinaGiri/AutoFlowMate/releases/download/v{version}/AutoFlowMate-v{version}-windows-x64.zip',
	],
});
