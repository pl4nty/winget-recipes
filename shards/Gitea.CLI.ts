export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://dl.gitea.com/gitea-cli/version.json',
		path: 'latest.version',
	},
	urls: [
		'https://dl.gitea.com/gitea-cli/{version}/gitea-cli-{version}-windows-amd64.exe',
		'https://dl.gitea.com/gitea-cli/{version}/gitea-cli-{version}-windows-arm64.exe',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://gitea.com/gitea/cli/releases/tag/v{version}',
	},
});
