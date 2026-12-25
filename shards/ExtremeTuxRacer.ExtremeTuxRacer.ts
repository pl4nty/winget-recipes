export default defineShard({
	strategy: 'sourceforge',
	sourceforge: {
		method: 'rss',
		project: 'extremetuxracer',
		file: '{version}/ExtremeTuxRacer.msi',
	},
	version: {
		source: 'display',
	},
	urls: [
		'https://sourceforge.net/projects/extremetuxracer/files/releases/{version}/ExtremeTuxRacer.msi/download',
	],
});
