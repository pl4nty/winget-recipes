export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'AnakinSkywalker0',
		repo: 'blackbox',
	},
	urls: [
		'https://github.com/AnakinSkywalker0/blackbox/releases/download/{github.rawTag}/bb-v{version}-setup-x64.exe',
	],
});
