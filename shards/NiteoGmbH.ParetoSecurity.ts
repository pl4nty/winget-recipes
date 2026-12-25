export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ParetoSecurity',
		repo: 'agent',
	},
	urls: [
		'https://github.com/ParetoSecurity/agent/releases/download/{version}/paretosecurity-installer-amd64.exe',
	],
});
