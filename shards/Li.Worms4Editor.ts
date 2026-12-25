export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://git.silica.codes/api/v1/repos/Li/Worms4Editor/releases/latest',
		path: 'tag_name',
	},
	version: '{version}.0',
	urls: [
		'https://git.silica.codes/Li/Worms4Editor/releases/download/v{version}/Worms%204%20Mayhem%21%20Save%20Editor.msi',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://git.silica.codes/Li/Worms4Editor/releases/tag/v{version}',
	},
});
