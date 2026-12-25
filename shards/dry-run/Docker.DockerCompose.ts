export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'docker',
		repo: 'compose',
	},
	urls: [
		'https://github.com/docker/compose/releases/download/v{version}/docker-compose-windows-x86_64.exe',
		'https://github.com/docker/compose/releases/download/v{version}/docker-compose-windows-aarch64.exe',
	],
});
