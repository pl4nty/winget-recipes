export default defineShard({
	strategy: 'sourceforge',
	sourceforge: {
		method: 'rss',
		project: 'tuxpaint',
		file: 'tuxpaint-{version}-windows-i686-installer.exe',
	},
	urls: [
		'https://sourceforge.net/projects/tuxpaint/files/tuxpaint/{version}/tuxpaint-{version}-windows-x86_64-installer.exe/download',
		'https://sourceforge.net/projects/tuxpaint/files/tuxpaint/{version}/tuxpaint-{version}-windows-i686-installer.exe/download',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://tuxpaint.org/latest/tuxpaint-{version}-press-release.php',
	},
});
