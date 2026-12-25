export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mediatriple',
		repo: 'cdnctl',
	},
	urls: [
		'https://github.com/mediatriple/cdnctl/releases/download/{github.rawTag}/cdnctl-{version}-windows-amd64.zip',
	],
});
