export default defineShard({
	strategy: 'sourceforge',
	sourceforge: {
		method: 'rss',
		project: 'mcomix',
		file: 'mcomix-win64-{version}.msi',
	},
	urls: [
		'https://downloads.sourceforge.net/project/mcomix/MComix-{version}/mcomix-win64-{version}.msi',
	],
});
