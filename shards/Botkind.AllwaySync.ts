export default defineShard({
	strategy: 'page-match',
	version: '{version|-|.}',
	pageMatch: {
		url: 'https://allwaysync.com/download',
		regex: /allwaysync-x64-(\d+(?:-\d+)+)\.msi/i,
	},
	urls: [
		'https://allwaysync.com/content/download/allwaysync-x64-{version}.msi',
		'https://allwaysync.com/content/download/allwaysync-{version}.msi',
		'https://allwaysync.com/content/download/allwaysync-x64-{version}.exe',
		'https://allwaysync.com/content/download/allwaysync-{version}.exe',
	],
});
