export default defineShard({
	strategy: 'sourceforge',
	sourceforge: {
		method: 'rss',
		project: 'qutemol',
		file: 'QuteMol.V{version}.setup.exe',
	},
	urls: [
		{
			url: 'https://sourceforge.net/projects/qutemol/files/qutemol/QuteMol%20V{version}/QuteMol.V{version}.setup.exe/download',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
});
