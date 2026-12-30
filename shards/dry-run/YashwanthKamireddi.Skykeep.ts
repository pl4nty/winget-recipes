export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'YashwanthKamireddi',
		repo: 'Skykeep',
	},
	urls: [
		'https://github.com/YashwanthKamireddi/Skykeep/releases/download/v{version}/Skykeep_{version}_x64-setup.exe',
	],
});
