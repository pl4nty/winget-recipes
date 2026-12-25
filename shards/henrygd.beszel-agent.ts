export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'henrygd',
		repo: 'beszel',
	},
	urls: [
		'https://github.com/henrygd/beszel/releases/download/v{version}/beszel-agent_windows_arm64.zip',
		'https://github.com/henrygd/beszel/releases/download/v{version}/beszel-agent_windows_amd64.zip',
	],
});
