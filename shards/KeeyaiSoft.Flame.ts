export default defineShard({
	strategy: 'sourceforge',
	sourceforge: {
		method: 'rss',
		project: 'keeyai-flame',
		file: 'Flame_{version}.msi',
	},
	urls: [
		'https://sourceforge.net/projects/keeyai-flame/files/keeyai-flame/Flame%20{version}/Flame_{version}.msi/download',
	],
});
