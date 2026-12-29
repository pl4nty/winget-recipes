export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'docker',
		repo: 'docker-agent',
	},
	version: 'vv{version}',
	urls: [
		'https://github.com/docker/docker-agent/releases/download/v{version}/docker-agent-windows-amd64.exe',
		'https://github.com/docker/docker-agent/releases/download/v{version}/docker-agent-windows-arm64.exe',
	],
});
