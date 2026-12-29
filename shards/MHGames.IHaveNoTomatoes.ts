export default defineShard({
	strategy: 'sourceforge',
	sourceforge: {
		method: 'rss',
		project: 'tomatoes',
		file: 'tomatoes-win32-{version}.exe',
	},
	urls: [
		'https://sourceforge.net/projects/tomatoes/files/tomatoes/{version}/tomatoes-win32-{version}.exe/download',
	],
});
