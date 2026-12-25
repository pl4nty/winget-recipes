export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://software.hydrosolutions.co.uk/winfap5/latest'],
		regex: /Winfap_Installer_(\d+(?:\.\d+)+)\.exe/i,
	},
	releaseNotes: {
		releaseNotesUrl: 'https://www.hydrosolutions.co.uk/software/winfap-5/whats-new/',
	},
});
