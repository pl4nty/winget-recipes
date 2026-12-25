export default defineShard({
	strategy: 'sourceforge',
	sourceforge: {
		method: 'rss',
		project: 'syncterm',
		file: 'SyncTERM-{version}-setup.exe',
	},
	urls: [
		'https://sourceforge.net/projects/syncterm/files/syncterm/syncterm-{version}/SyncTERM-{version}-setup.exe/download',
	],
});
