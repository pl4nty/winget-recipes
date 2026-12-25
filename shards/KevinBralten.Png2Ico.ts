export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'kbralten',
		repo: 'png2ico',
	},
	version: {
		source: 'display',
	},
	urls: [
		{
			url: 'https://github.com/kbralten/png2ico/releases/download/{github.rawTag}/Png2Ico-{github.rawTag}-installer.msi',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
