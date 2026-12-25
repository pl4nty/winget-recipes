export default defineShard({
	strategy: 'sourceforge',
	sourceforge: {
		method: 'rss',
		project: 'sagethumbs',
	},
	urls: [
		'https://sourceforge.net/projects/sagethumbs/files/sagethumbs_{version}_setup.exe/download',
	],
});
