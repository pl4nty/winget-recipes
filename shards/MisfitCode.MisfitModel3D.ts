export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://sourceforge.net/projects/misfitmodel3d/rss',
		regex: /files\/misfitmodel3d-stable\/mm3d-(\d+(?:\.\d+)+)\/mm3d-/i,
	},
	urls: [
		'https://sourceforge.net/projects/misfitmodel3d/files/misfitmodel3d-stable/mm3d-{version}/mm3d-{version|.|_}-win32-installer.exe/download',
	],
});
