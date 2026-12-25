export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: [
			'https://aka.ms/dotnet/9/aspire/ga/daily/aspire-cli-win-x64.zip',
			'https://aka.ms/dotnet/9/aspire/ga/daily/aspire-cli-win-arm64.zip',
		],
		regex: /\/aspire-cli-win-(?:x64|arm64)-(\d+(?:\.\d+)+)\.zip$/i,
	},
	releaseNotes: {
		releaseNotesUrl: 'https://aspire.dev',
	},
});
