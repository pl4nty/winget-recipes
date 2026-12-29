export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.visionaid.co.uk/visionaid-international---voice-downloads',
		regex: /v2\/VisionAid%20Hungarian%20Vocalizer%20Voice%20Pack%20(\d+(?:\.\d+)+)\.msi/i,
	},
	urls: [
		'https://visoftware.blob.core.windows.net/voices/windows/v2/VisionAid%20Hungarian%20Vocalizer%20Voice%20Pack%20{version}.msi',
	],
});
