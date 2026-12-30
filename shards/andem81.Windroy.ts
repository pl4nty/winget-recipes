export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://sourceforge.net/projects/windroy/rss?path=/',
		regex: /files\/(?<file>[\d.]+\/windroy_\d+\.exe)\/download/,
	},
	version: { source: 'product' },
	urls: ['https://sourceforge.net/projects/windroy/files/{captures.file}/download'],
	state: { source: 'value', value: '{version}' },
});
