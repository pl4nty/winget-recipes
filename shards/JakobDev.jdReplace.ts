export default defineShard({
	strategy: 'sourceforge',
	sourceforge: {
		method: 'rss',
		project: 'jdreplace',
		file: 'jdReplace-{version}-WindowsInstaller.exe',
	},
	urls: [
		'https://sourceforge.net/projects/jdreplace/files/{version}/jdReplace-{version}-WindowsInstaller.exe/download',
		'https://sourceforge.net/projects/jdreplace/files/{version}/jdReplace-{version}-WindowsInstaller.exe/download',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://codeberg.org/JakobDev/jdReplace/releases/tag/{version}',
	},
});
