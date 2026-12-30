export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://grimdex.dev/release/latest.json',
		path: 'version',
	},
	urls: ['https://grimdex.dev/release/releases/GrimDex-{version}-portable.zip'],
	releaseNotes: {
		releaseNotesUrl: 'https://grimdex.dev/changelog',
	},
});
