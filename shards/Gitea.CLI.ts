export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://gitea.com/gitea/cli/releases/tag/v2.3.0',
		regex: /(\d+(?:\.\d+)+)\/gitea-cli-\d+(?:\.\d+)+-windows-amd64\.exe/i,
	},
	urls: [
		'https://dl.gitea.com/gitea-cli/{version}/gitea-cli-{version}-windows-amd64.exe',
		'https://dl.gitea.com/gitea-cli/{version}/gitea-cli-{version}-windows-arm64.exe',
	],
});
