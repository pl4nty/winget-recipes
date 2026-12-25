export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'deepnight',
		repo: 'ldtk',
	},
	urls: [
		'https://github.com/deepnight/ldtk/releases/download/{github.rawTag}/LDtk-{version}-installer.exe',
	],
});
