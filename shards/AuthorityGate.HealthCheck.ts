export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'AuthorityGate',
		repo: 'HorizonHealthCheck',
	},
	urls: [
		'https://github.com/AuthorityGate/HorizonHealthCheck/releases/download/{github.rawTag}/AuthorityGate-HealthCheck-Setup-{version}-x64.exe',
	],
});
