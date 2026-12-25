export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'johnperky',
		repo: 'ResolutionFileManager',
	},
	urls: [
		'https://github.com/johnperky/ResolutionFileManager/releases/download/{github.rawTag}/ResolutionFileManager-{version}.exe',
	],
});
