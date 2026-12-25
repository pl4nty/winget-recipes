export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'AlinTibi',
		repo: 'APIModelForge',
	},
	urls: [
		'https://github.com/AlinTibi/APIModelForge/releases/download/{github.rawTag}/APIModelForge-v{version}-win-x64.zip',
	],
});
