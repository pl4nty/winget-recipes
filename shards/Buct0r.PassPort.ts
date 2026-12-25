export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Buct0r',
		repo: 'PassPort',
	},
	urls: [
		'https://github.com/Buct0r/PassPort/releases/download/{github.rawTag}/PassPort-GUI-CLI-setup.exe',
	],
});
