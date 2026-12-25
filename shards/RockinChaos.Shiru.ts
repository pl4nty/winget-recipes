export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'RockinChaos',
		repo: 'Shiru',
	},
	urls: [
		'https://github.com/RockinChaos/Shiru/releases/download/v{version}/win-Shiru-v{version}-installer.exe',
	],
});
