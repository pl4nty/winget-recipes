export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'gittower',
		repo: 'git-flow-next',
	},
	urls: [
		'https://github.com/gittower/git-flow-next/releases/download/v{version}/git-flow-next-v{version}-windows-386.zip',
		'https://github.com/gittower/git-flow-next/releases/download/v{version}/git-flow-next-v{version}-windows-amd64.zip',
		'https://github.com/gittower/git-flow-next/releases/download/v{version}/git-flow-next-v{version}-windows-arm64.zip',
	],
});
