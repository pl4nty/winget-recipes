export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://api.bitbucket.org/2.0/repositories/michalhavranek/wphfxwin/refs/tags?sort=-target.date&pagelen=1&fields=values.name',
		path: 'values.0.name',
	},
	urls: [
		'https://bitbucket.org/michalhavranek/wphfxwin/downloads/wphfxwin_inst-update_{version}.exe',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://bitbucket.org/michalhavranek/wphfxwin/src/master/readme.md',
	},
});
