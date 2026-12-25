export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'AlinTibi',
		repo: 'SubtitleDoctor',
	},
	urls: [
		'https://github.com/AlinTibi/SubtitleDoctor/releases/download/{github.rawTag}/SubtitleDoctor-v{version}-win-x64.zip',
	],
});
