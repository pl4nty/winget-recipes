export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://getbrightpilot.com/brightpilot/en/',
		regex: /BrightPilot-(?<version>\d+(?:\.\d+)+)-Setup\.exe/i,
	},
	urls: ['https://download.getbrightpilot.com/BrightPilot-{version}-Setup.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://getbrightpilot.com/brightpilot/en/changelog/',
	},
});
