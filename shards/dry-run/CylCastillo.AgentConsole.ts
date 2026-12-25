export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'cyl-castillo',
		repo: 'agent-console',
	},
	urls: [
		'https://github.com/cyl-castillo/agent-console/releases/download/v{version}/Agent.Console_{version}_x64-setup.exe',
	],
});
