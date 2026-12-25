export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://clumsyslab.tech/clumsylinkwatch/software/manifest.json',
		path: 'releases.0.version',
	},
	urls: [
		'https://clumsyslab.tech/clumsylinkwatch/software/ClumsyLinkWatch%20Setup%20{version}.exe',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://clumsyslab.tech/clumsylinkwatch/changelog.html',
	},
});
