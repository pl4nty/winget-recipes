export default defineShard({
	strategy: 'sourceforge',
	sourceforge: {
		method: 'rss',
		project: 'album-art',
		file: 'AlbumArtDownloaderXUI-{version}.exe',
	},
	urls: [
		'https://sourceforge.net/projects/album-art/files/album-art-xui/AlbumArtDownloaderXUI-{version}.exe/download',
	],
	releaseNotes: {
		releaseNotesUrl:
			'https://sourceforge.net/projects/album-art/files/album-art-xui/Changelog.txt/download',
	},
});
