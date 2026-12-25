export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'xudesheng',
		repo: 'quorum',
	},
	urls: [
		'https://github.com/xudesheng/quorum/releases/download/v{version}/quorum-v{version}-windows-x64.zip',
	],
});
