export default defineShard({
	strategy: 'sourceforge',
	sourceforge: {
		method: 'rss',
		project: 'dvdflick',
		file: 'dvdflick_setup_{version}.exe',
	},
	urls: [
		'https://sourceforge.net/projects/dvdflick/files/dvdflick/DVD%20Flick%20{version}/dvdflick_setup_{version}.exe/download',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.dvdflick.net/changelog.php',
	},
});
