export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Marcus-Boni',
		repo: 'ISPer',
	},
	urls: [
		'https://github.com/Marcus-Boni/ISPer/releases/download/v{version}/ISPer_{version}_x64-cpu-setup.exe',
	],
});
