export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'HighlightPC',
		repo: 'copy-sync',
	},
	urls: [
		'https://github.com/HighlightPC/copy-sync/releases/download/v{version}/HPC-CopySync-Setup-{version}.exe',
	],
});
