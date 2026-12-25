export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://sourceforge.net/projects/qttabbar/rss',
		regex: /\/files\/(?<dir>[^/<]+)\/qttabbar-v(?<version>[^/<]+)\.msi\/download/i,
	},
	version: {
		source: 'display',
	},
	urls: [
		{
			url: 'https://sourceforge.net/projects/qttabbar/files/{captures.dir}/qttabbar-v{version}.msi/download',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
});
