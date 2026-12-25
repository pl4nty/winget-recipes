export default defineShard({
	strategy: 'sourceforge',
	sourceforge: {
		method: 'rss',
		project: 'buzz-captions',
	},
	urls: [
		'https://sourceforge.net/projects/buzz-captions/files/Buzz-{version}-Windows-X64.zip/download',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://github.com/chidiwilliams/buzz/releases/tag/v{version}',
	},
});
