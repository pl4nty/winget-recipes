export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'nuitsjp',
		repo: 'commit-spark',
	},
	urls: [
		'https://github.com/nuitsjp/commit-spark/releases/download/v{version}/commit-spark_windows_amd64.zip',
	],
});
