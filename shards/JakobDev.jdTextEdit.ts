export default defineShard({
	strategy: 'sourceforge',
	sourceforge: {
		method: 'rss',
		project: 'jdtextedit',
		file: 'jdTextEdit-{version}-WindowsInstaller.exe',
	},
	urls: [
		'https://sourceforge.net/projects/jdtextedit/files/{version}/jdTextEdit-{version}-WindowsInstaller.exe/download',
		'https://sourceforge.net/projects/jdtextedit/files/{version}/jdTextEdit-{version}-WindowsInstaller.exe/download',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://codeberg.org/JakobDev/jdTextEdit/releases/tag/{version}',
	},
});
