export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://slack.com/api/desktop.latestRelease?arch=x64&variant=exe',
		path: 'version',
	},
	urls: [
		'https://downloads.slack-edge.com/desktop-releases/windows/x64/{version}/SlackSetup.exe',
		'https://downloads.slack-edge.com/desktop-releases/windows/x64/{version}/Slack.msix',
		'https://downloads.slack-edge.com/desktop-releases/windows/arm64/{version}/Slack.msix',
	],
});
