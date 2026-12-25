export default defineShard({
	strategy: 'sourceforge',
	sourceforge: {
		method: 'rss',
		project: 'dropit',
		file: 'DropIt_v{version}_Setup.exe',
	},
	urls: [
		'https://sourceforge.net/projects/dropit/files/DropIt/v{version}/DropIt_v{version}_Setup.exe/download',
	],
});
