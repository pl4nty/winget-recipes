export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://sourceforge.net/projects/freepascal/rss?path=/Win32',
		regex: /\/Win32\/(\d+(?:\.\d+)+)\/fpc-\d+(?:\.\d+)+\.win32\.and\.win64\.exe\//i,
	},
	urls: [
		{
			url: 'https://sourceforge.net/projects/freepascal/files/Win32/{version}/fpc-{version}.win32.and.win64.exe/download',
			overrides: {
				Architecture: 'x86',
			},
		},
		{
			url: 'https://sourceforge.net/projects/freepascal/files/Win32/{version}/fpc-{version}.win32.and.win64.exe/download',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
