export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://config.teams.microsoft.com/config/v1/MicrosoftTeams/48_1.0.0.0?environment=life&agents=TeamsBuilds',
		path: 'TeamsBuilds.BuildSettings.WebView2.x64.latestVersion',
	},
	urls: [
		'https://statics.teams.cdn.live.net/production-windows-x86/{version}/MicrosoftTeams-x86.msix',
		'https://statics.teams.cdn.live.net/production-windows-x64/{version}/MicrosoftTeams-x64.msix',
		'https://statics.teams.cdn.live.net/production-windows-arm64/{version}/MicrosoftTeams-arm64.msix',
	],
});
