export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://efotinis.neocities.org/deskpins/',
		regex: /\/downloads\/DeskPins-(\d+(?:\.\d+)+)-setup\.exe/i,
	},
	urls: ['https://efotinis.neocities.org/downloads/DeskPins-{version}-setup.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://efotinis.neocities.org/deskpins/changelog.txt',
	},
});
