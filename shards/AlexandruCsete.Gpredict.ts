export default defineShard({
	strategy: 'sourceforge',
	sourceforge: {
		method: 'rss',
		project: 'gpredict',
		file: 'gpredict-win32-{version}.zip',
	},
	urls: [
		'https://sourceforge.net/projects/gpredict/files/Gpredict/{version}/gpredict-win32-{version}.zip/download',
	],
});
