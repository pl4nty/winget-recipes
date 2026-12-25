export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://sourceforge.net/projects/frhed/rss',
		regex:
			/\/(?<folder>(?:1\.%20Stable|3\.%20Alpha)%20Releases)\/(?<version>\d+(?:\.\d+)+)\/Frhed-\d+(?:\.\d+)+-Setup\.exe\//i,
	},
	urls: [
		'https://sourceforge.net/projects/frhed/files/{captures.folder}/{version}/Frhed-{version}-Setup.exe/download',
	],
});
