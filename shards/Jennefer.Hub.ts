export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://releases.jennefer.dev/apps/hub/stable/latest.json',
		path: 'version',
	},
	urls: [
		'https://releases.jennefer.dev/apps/hub/stable/{version}/Jennefer_Hub_{version}_x64-setup.exe',
	],
	releaseNotes: { releaseNotesUrl: 'https://jennefer.dev/changelog' },
});
