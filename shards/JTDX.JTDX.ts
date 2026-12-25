export default defineShard({
	strategy: 'sourceforge',
	sourceforge: {
		method: 'rss',
		project: 'jtdx',
		file: 'jtdx-{version}-win32.exe',
	},
	urls: [
		'https://sourceforge.net/projects/jtdx/files/jtdx_{version}/Microsoft%20Windows/16-bit_audio/jtdx-{version}-win32.exe/download',
		'https://sourceforge.net/projects/jtdx/files/jtdx_{version}/Microsoft%20Windows/16-bit_audio/jtdx-{version}-win64.exe/download',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://sourceforge.net/projects/jtdx/files/jtdx_{version}/',
	},
});
