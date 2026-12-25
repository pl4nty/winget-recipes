export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'fgilde',
		repo: 'QuickRun',
	},
	urls: [
		'https://github.com/fgilde/QuickRun/releases/download/{github.rawTag}/quickrun-win-x64.zip',
		'https://github.com/fgilde/QuickRun/releases/download/{github.rawTag}/quickrun-win-arm64.zip',
	],
});
