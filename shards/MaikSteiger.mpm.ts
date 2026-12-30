export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://codeberg.org/api/v1/repos/maik-steiger/mpm/releases/latest',
		path: 'tag_name',
	},
	versionRemove: 'v',
	urls: [
		'https://codeberg.org/maik-steiger/mpm/releases/download/v{version}/mpm-windows-x86_64.exe',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://codeberg.org/maik-steiger/mpm/releases/tag/v{version}',
	},
});
