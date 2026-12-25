export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ssawaki',
		repo: 'dockl',
	},
	urls: [
		'https://github.com/ssawaki/dockl/releases/download/{github.rawTag}/Dockl_{version}_x64-setup.exe',
	],
});
