export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'docker',
		repo: 'sbx-releases',
	},
	urls: [
		'https://github.com/docker/sbx-releases/releases/download/v{version}/DockerSandboxes.msi',
	],
});
