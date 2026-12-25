export default defineShard({
	strategy: 'sourceforge',
	sourceforge: {
		method: 'rss',
		project: 'miranda',
		file: 'miranda-im-v{version}-unicode.exe',
	},
	urls: [
		'https://sourceforge.net/projects/miranda/files/miranda-im/{version}.0/miranda-im-v{version}-unicode.exe/download',
	],
});
