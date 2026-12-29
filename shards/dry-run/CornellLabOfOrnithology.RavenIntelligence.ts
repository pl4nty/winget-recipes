export default defineShard({
	strategy: 'json',
	version: '{version}.0',
	json: {
		url: 'https://updates.ravensoundsoftware.com/updates/workbench/raven_intelligence/win_x64/update.json',
		path: 'versionId.version',
	},
	urls: [
		'https://updates.ravensoundsoftware.com/updates/workbench/raven_intelligence/win_x64/Raven-Intelligence-{version}.0.exe',
	],
});
