export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://michalhavranek.bitbucket.io/wphfx/index.html',
		regex: /wphfxwin_inst-update_(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: [
		'https://bitbucket.org/michalhavranek/wphfxwin/downloads/wphfxwin_inst-update_{version}.exe',
	],
});
