export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'docker',
		repo: 'sbx-releases',
	},
	urls: [
		{
			url: 'https://github.com/docker/sbx-releases/releases/download/v{version}/DockerSandboxes.msi',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
