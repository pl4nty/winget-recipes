export default defineShard({
	strategy: 'page-match',
	version: '{version|_|.}',
	pageMatch: {
		url: 'https://ggnome.com/ggpkgviewer/',
		regex: /ggpkg_viewer-(\d+(?:_\d+)+)_win_na\.exe/i,
	},
	urls: [
		'https://ggnome.com/download/ggpkgviewer/ggpkg_viewer-{version}_win_na.exe',
		'https://ggnome.com/download/ggpkgviewer/ggpkg_viewer-{version}_win.exe',
	],
});
