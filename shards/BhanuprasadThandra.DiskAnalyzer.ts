export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'codewithcto',
		repo: 'disk-analyzer',
	},
	urls: [
		'https://github.com/codewithcto/disk-analyzer/releases/download/v{version}/DiskAnalyzer-Setup-x64.msi',
	],
});
