export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'hhhhhffd',
		repo: 'trayforge',
	},
	urls: [
		'https://github.com/hhhhhffd/trayforge/releases/download/v{version}/Trayforge_{version}_x64-setup.exe',
	],
});
