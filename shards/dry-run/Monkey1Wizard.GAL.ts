export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'monkey1wizard',
		repo: 'golem-agents-legion',
	},
	urls: [
		'https://github.com/monkey1wizard/golem-agents-legion/releases/download/v{version}/gal-v{version}-windows-x64.zip',
		'https://github.com/monkey1wizard/golem-agents-legion/releases/download/v{version}/gal-v{version}-windows-arm64.zip',
	],
});
