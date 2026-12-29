export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'AuthorityGate',
		repo: 'RackSight',
	},
	urls: [
		'https://github.com/AuthorityGate/RackSight/releases/download/{github.rawTag}/RackSight-Setup-{version}-x64.exe',
	],
});
