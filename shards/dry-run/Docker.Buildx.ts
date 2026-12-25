export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'docker',
		repo: 'buildx',
	},
	urls: [
		'https://github.com/docker/buildx/releases/download/v{version}/buildx-v{version}.windows-amd64.exe',
		'https://github.com/docker/buildx/releases/download/v{version}/buildx-v{version}.windows-arm64.exe',
	],
});
