export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'AlinTibi',
		repo: 'ConfigDoctor',
	},
	urls: [
		'https://github.com/AlinTibi/ConfigDoctor/releases/download/{github.rawTag}/ConfigDoctor-v{version}-win-x64.zip',
	],
});
