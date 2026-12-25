export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'rdaiven',
		repo: 'localdock',
	},
	urls: [
		'https://github.com/rdaiven/localdock/releases/download/{github.rawTag}/LocalDock_{version}_x64-setup.exe',
	],
});
