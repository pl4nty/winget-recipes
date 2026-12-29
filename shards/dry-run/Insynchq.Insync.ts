export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://cdn.insynchq.com/web/webflow/js/windows_download_links.js',
		regex: /win\/Insync-(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://cdn.insynchq.com/builds/win/Insync-{version}.exe'],
});
