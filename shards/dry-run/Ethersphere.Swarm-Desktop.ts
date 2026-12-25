export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ethersphere',
		repo: 'swarm-desktop',
	},
	urls: [
		'https://github.com/ethersphere/swarm-desktop/releases/download/v{version}/Swarm.Desktop-{version}.Setup.exe',
		'https://github.com/ethersphere/swarm-desktop/releases/download/v{version}/Swarm.Desktop-win32-x64-{version}.zip',
	],
});
