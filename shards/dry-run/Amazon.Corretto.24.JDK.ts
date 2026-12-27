export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://corretto.aws/downloads/latest/amazon-corretto-24-x64-windows-jdk.msi'],
		regex:
			/\/downloads\/resources\/(\d+(?:\.\d+){3})(?:\.\d+)*\/amazon-corretto-[\d.]+-windows-x(?:64|86)\.msi$/i,
	},
	releaseNotes: {
		releaseNotesUrl: 'https://github.com/corretto/corretto-24/blob/develop/CHANGELOG.md',
	},
});
