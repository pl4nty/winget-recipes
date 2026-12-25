export default defineShard({
	strategy: 'sourceforge',
	sourceforge: {
		method: 'rss',
		project: 'maxima',
		file: 'maxima-{version}-win64.exe',
	},
	urls: [
		'https://sourceforge.net/projects/maxima/files/Maxima-Windows/{version}-Windows/maxima-{version}-win64.exe/download',
	],
});
