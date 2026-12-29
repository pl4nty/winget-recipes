export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'AuthorityGate',
		repo: 'RackSight',
	},
	urls: [
		'https://github.com/AuthorityGate/RackSight/releases/download/{github.rawTag}/RackSight-IIS-Server-{version}.exe',
	],
});
