export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://corretto.aws/downloads/latest/amazon-corretto-19-x64-windows-jdk.msi'],
		regex:
			/\/resources\/(?<full>(?<version>\d+(?:\.\d+){3})(?:\.\d+)?)\/amazon-corretto-[\d.]+-windows-x64\.msi$/i,
	},
	urls: [
		'https://corretto.aws/downloads/resources/{captures.full}/amazon-corretto-{captures.full}-windows-x64.msi',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://github.com/corretto/corretto-19/blob/develop/CHANGELOG.md',
	},
});
