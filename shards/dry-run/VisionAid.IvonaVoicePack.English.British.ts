export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.visionaid.co.uk/visionaid-international---voice-downloads',
		regex:
			/v2\/VisionAid%20English%20-%20British%20Ivona%20Voice%20Pack%20Setup%20(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: [
		'https://visoftware.blob.core.windows.net/voices/windows/v2/VisionAid%20English%20-%20British%20Ivona%20Voice%20Pack%20Setup%20{version}.exe',
	],
});
