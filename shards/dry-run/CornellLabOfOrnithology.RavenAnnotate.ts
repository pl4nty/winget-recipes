export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://updates.ravensoundsoftware.com/updates/workbench/raven_annotate/win_x64/update.json',
		path: 'versionId.version',
	},
	urls: [
		'https://updates.ravensoundsoftware.com/updates/workbench/raven_annotate/win_x64/Raven-Annotate-{version}.exe',
	],
});
