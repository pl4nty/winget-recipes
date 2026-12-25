export default defineShard({
	strategy: 'sourceforge',
	sourceforge: {
		method: 'rss',
		project: 'jdappstreamedit',
		file: 'jdAppStreamEdit-{version}-WindowsInstaller.exe',
	},
	urls: [
		'https://sourceforge.net/projects/jdappstreamedit/files/{version}/jdAppStreamEdit-{version}-WindowsInstaller.exe/download',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://codeberg.org/JakobDev/jdAppStreamEdit/releases/tag/{version}',
	},
});
