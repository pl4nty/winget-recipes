export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'httpsagent',
		repo: 'httpsagent',
	},
	urls: [
		'https://github.com/httpsagent/httpsagent/releases/download/v{version}/httpsagent-{version}-win-x64.zip',
		'https://github.com/httpsagent/httpsagent/releases/download/v{version}/httpsagent-{version}-win-arm64.zip',
	],
});
