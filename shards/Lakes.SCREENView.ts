export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.weblakes.com/software/freeware/screen-view/',
		regex:
			/\/products\/screen\/update\/Lakes_Environmental_SCREEN_View_V\.(?<version>\d+(?:\.\d+)+)_Install\.exe/i,
	},
	urls: [
		'https://www.weblakes.com/products/screen/update/Lakes_Environmental_SCREEN_View_V.{version}_Install.exe',
	],
	releaseNotes: {
		releaseNotesUrl:
			'https://www.weblakes.com/products/screen/resources/lakes_screen_view_release_notes.pdf',
	},
});
