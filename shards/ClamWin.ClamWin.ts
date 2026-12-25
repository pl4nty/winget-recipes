export default defineShard({
	strategy: 'sourceforge',
	sourceforge: {
		method: 'rss',
		project: 'clamwin',
		file: 'clamwin-{version}-setup.exe',
	},
	urls: [
		'https://sourceforge.net/projects/clamwin/files/clamwin/{version}/clamwin-{version}-setup.exe/download',
	],
});
