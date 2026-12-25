export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Azure',
		repo: 'BatchExplorer',
		tagRegex: /-stable\.\d+$/,
	},
	urls: [
		'https://github.com/Azure/BatchExplorer/releases/download/{github.rawTag}/BatchExplorer.Setup.{github.tag}.exe',
	],
});
