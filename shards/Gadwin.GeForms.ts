export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://www.gadwin.com/download/gfsetup.exe'],
		regex: /\/GeForms(?<major>\d)(?<minor>\d+)_Setup\.zip$/i,
	},
	version: '{captures.major}.{captures.minor}',
	urls: ['https://www.gadwin.com/download/GeForms{captures.major}{captures.minor}_Setup.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.gadwin.com/geforms/',
	},
});
