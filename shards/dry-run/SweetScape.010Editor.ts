export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.sweetscape.com/010editor/release_notes.html',
		regex: /<h\d+>Version\s*(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://download.sweetscape.com/010EditorWin32Installer{version}.exe',
		'https://download.sweetscape.com/010EditorWin64Installer{version}.exe',
	],
});
