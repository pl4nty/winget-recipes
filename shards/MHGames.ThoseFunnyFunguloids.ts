export default defineShard({
	strategy: 'sourceforge',
	sourceforge: {
		method: 'rss',
		project: 'funguloids',
		file: 'funguloids-win32-{version}.exe',
	},
	urls: [
		'https://sourceforge.net/projects/funguloids/files/{version}/funguloids-win32-{version}.exe/download',
	],
});
