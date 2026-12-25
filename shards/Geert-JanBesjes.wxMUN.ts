export default defineShard({
	strategy: 'sourceforge',
	sourceforge: {
		method: 'rss',
		project: 'wxmun',
		file: 'wxmun-{version}-setup-win32.exe',
	},
	urls: [
		'https://sourceforge.net/projects/wxmun/files/wxmun/{version}/wxmun-{version}-setup-win32.exe/download',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://sourceforge.net/projects/wxmun/files/wxmun/{version}/',
	},
});
