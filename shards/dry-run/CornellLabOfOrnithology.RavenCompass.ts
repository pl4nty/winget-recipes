export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://updates.ravensoundsoftware.com/updates/workbench/raven_compass/win_x64/update.json',
		path: 'versionId.version',
	},
	urls: [
		'https://updates.ravensoundsoftware.com/updates/workbench/raven_compass/win_x64/Raven-Compass-{version}.exe',
	],
});
