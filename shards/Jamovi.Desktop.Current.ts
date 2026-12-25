export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.jamovi.org/releases.html',
		regex: /font-bold">\s*(?<version>\d+\.\d+)\s*</i,
	},
	version: '{version}.0.0',
	urls: [
		'https://archives.jamovi.org/jamovi-{version}.0.0-win-x64.exe',
		'https://archives.jamovi.org/jamovi-{version}.0.0-win-x64.msix',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.jamovi.org/releases.html',
	},
});
