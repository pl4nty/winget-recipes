export default defineShard({
	strategy: 'sourceforge',
	sourceforge: {
		method: 'rss',
		project: 'jddesktopentryedit',
		file: 'jdDesktopEntryEdit-{version}-WindowsInstaller.exe',
	},
	urls: [
		'https://sourceforge.net/projects/jddesktopentryedit/files/{version}/jdDesktopEntryEdit-{version}-WindowsInstaller.exe/download',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://sourceforge.net/projects/jddesktopentryedit/files/{version}/',
	},
});
