export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'NewzenMC',
		repo: 'NewzenLauncher',
		method: 'api-sort',
	},
	urls: [
		'https://github.com/NewzenMC/NewzenLauncher/releases/download/{github.rawTag}/NewzenLauncher-setup-{version}.exe',
	],
});
