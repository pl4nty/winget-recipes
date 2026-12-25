export default defineShard({
	strategy: 'sourceforge',
	sourceforge: {
		method: 'rss',
		project: 'zint',
		file: 'zint-{version}-win32.zip',
	},
	urls: [
		'https://sourceforge.net/projects/zint/files/zint/{version}/zint-{version}-win32.zip/download',
	],
});
