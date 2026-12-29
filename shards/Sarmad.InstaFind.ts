export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sarmadiq9090-coder',
		repo: 'arabic-file-search',
	},
	urls: [
		'https://github.com/sarmadiq9090-coder/arabic-file-search/releases/download/v{version}/bahth.exe',
	],
});
