export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://sourceforge.net/projects/kile/rss?path=/unstable',
		regex:
			/\/files\/(?<path>unstable\/[^/]+\/kile-(?<version>\d+(?:\.\d+)+)-\d+-windows-msvc\d+_64-cl\.exe)/i,
	},
	urls: ['https://sourceforge.net/projects/kile/files/{captures.path}/download'],
});
