export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Skardyy',
		repo: 'mcat',
	},
	urls: [
		{
			url: 'https://github.com/Skardyy/mcat/releases/download/{github.rawTag}/mcat-{github.rawTag}-x86_64-pc-windows-msvc.zip',
			nestedInstallerMatches: ['mcat.exe'],
		},
	],
});
