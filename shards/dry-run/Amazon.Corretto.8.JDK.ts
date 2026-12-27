export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: [
			'https://corretto.aws/downloads/latest/amazon-corretto-8-x86-windows-jdk.msi',
			'https://corretto.aws/downloads/latest/amazon-corretto-8-x64-windows-jdk.msi',
		],
		regex:
			/\/downloads\/resources\/8\.(\d+)\.\d+\.\d+\/amazon-corretto-8\.[\d.]+-windows-x(?:64|86)-jdk\.msi$/i,
	},
	version: '1.8.0.{version}',
	releaseNotes: {
		releaseNotesUrl: 'https://github.com/corretto/corretto-8/blob/develop/CHANGELOG.md',
	},
});
