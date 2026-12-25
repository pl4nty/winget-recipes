export default defineShard({
	strategy: 'sourceforge',
	sourceforge: {
		method: 'rss',
		project: 'warsetup',
		file: 'WarSetup-{version}.msi',
	},
	urls: [
		'https://sourceforge.net/projects/warsetup/files/warsetup/{version}/WarSetup-{version}.msi/download',
	],
});
