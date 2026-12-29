export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://sourceforge.net/projects/eraser/rss?path=/Eraser%206',
		regex: /\/files\/(?<path>Eraser%206\/[\d.]+\/Eraser%20(?<version>\d+(?:\.\d+)+)\.exe)/i,
	},
	version: ({ version }) => version.replace(/^(\d+\.\d+)\.\d+/, '$1'),
	urls: ['https://sourceforge.net/projects/eraser/files/{captures.path}/download'],
});
