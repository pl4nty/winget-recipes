export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'docker',
		repo: 'docker-credential-helpers',
	},
	urls: [
		'https://github.com/docker/docker-credential-helpers/releases/download/v{version}/docker-credential-wincred-v{version}.windows-amd64.exe',
		'https://github.com/docker/docker-credential-helpers/releases/download/v{version}/docker-credential-wincred-v{version}.windows-arm64.exe',
	],
});
