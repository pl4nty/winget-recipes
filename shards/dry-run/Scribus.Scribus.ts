export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://sourceforge.net/projects/scribus/rss?path=/scribus',
		regex: /\/scribus\/(1\.6\.\d+)\/scribus-[\d.]+-windows-x64\.exe/i,
	},
	urls: [
		'https://sourceforge.net/projects/scribus/files/scribus/{version}/scribus-{version}-windows.exe/download',
		'https://sourceforge.net/projects/scribus/files/scribus/{version}/scribus-{version}-windows-x64.exe/download',
	],
});
