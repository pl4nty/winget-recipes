export default defineShard({
	strategy: 'sourceforge',
	sourceforge: {
		method: 'rss',
		project: 'artha',
		file: '{version}/artha_',
	},
	version: '{version}.0',
	urls: [
		'https://sourceforge.net/projects/artha/files/artha/{version}/artha_{version}.0.exe/download',
	],
});
