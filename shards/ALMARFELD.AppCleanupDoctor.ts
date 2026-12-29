export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'AlinTibi',
		repo: 'AppCleanupDoctor',
	},
	urls: [
		'https://github.com/AlinTibi/AppCleanupDoctor/releases/download/v{version}/AppCleanupDoctor-v{version}-win-x64.zip',
	],
});
