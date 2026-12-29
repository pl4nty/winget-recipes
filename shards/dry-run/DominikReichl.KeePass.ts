export default defineShard({
	strategy: 'page-match',
	version: ({ version }) => (version.split('.').length === 2 ? `${version}.0` : version),
	pageMatch: {
		url: 'https://sourceforge.net/projects/keepass/rss',
		regex: /KeePass%202\.x\/(\d+(?:\.\d+)+)\/KeePass-\d+(?:\.\d+)+-Setup\.exe/i,
	},
	urls: [
		'https://sourceforge.net/projects/keepass/files/KeePass%202.x/{version}/KeePass-{version}-Setup.exe/download',
		'https://sourceforge.net/projects/keepass/files/KeePass%202.x/{version}/KeePass-{version}.msi/download',
	],
});
