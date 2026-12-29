export default defineShard({
	strategy: 'sourceforge',
	sourceforge: {
		method: 'rss',
		project: 'rhash',
		file: 'rhash-{version}-win32.zip',
	},
	urls: [
		'https://sourceforge.net/projects/rhash/files/rhash/{version}/rhash-{version}-win32.zip/download',
		'https://sourceforge.net/projects/rhash/files/rhash/{version}/rhash-{version}-win64.zip/download',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://github.com/rhash/RHash/blob/v{version}/ChangeLog',
	},
});
