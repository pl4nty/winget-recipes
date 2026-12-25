export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'AdrienAvalon',
		repo: 'avash',
	},
	urls: [
		'https://github.com/AdrienAvalon/avash/releases/download/{github.rawTag}/Avash_{version}_x64-setup.exe',
	],
});
