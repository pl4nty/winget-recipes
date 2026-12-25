export default defineShard({
	strategy: 'sourceforge',
	sourceforge: {
		method: 'rss',
		project: 'sox',
		file: 'sox-{version}-win32.zip',
	},
	urls: [
		{
			url: 'https://sourceforge.net/projects/sox/files/sox/{version}/sox-{version}-win32.zip/download',
			nestedInstallerMatches: ['sox.exe'],
		},
	],
});
