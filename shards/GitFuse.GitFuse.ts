export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'VectorSolus',
		repo: 'GitFuse',
	},
	urls: [
		'https://github.com/VectorSolus/GitFuse/releases/download/{github.rawTag}/gitfuse_{version}_windows_amd64.zip',
	],
});
