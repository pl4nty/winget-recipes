export default defineShard({
	strategy: 'sourceforge',
	sourceforge: {
		method: 'rss',
		project: 'rapidcrc',
		file: 'RapidCRC_{version}_setup_NT.exe',
	},
	urls: [
		{
			url: 'https://sourceforge.net/projects/rapidcrc/files/RapidCRC/RapidCRC%20{version}/RapidCRC_{version}_setup_NT.exe/download',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://rapidcrc.sourceforge.net/',
	},
});
