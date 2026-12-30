export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'goptics',
		repo: 'vizb',
	},
	urls: [
		'https://github.com/goptics/vizb/releases/download/{github.rawTag}/vizb@{version}-windows-amd64.zip',
		'https://github.com/goptics/vizb/releases/download/{github.rawTag}/vizb@{version}-windows-arm64.zip',
	],
});
