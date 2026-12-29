export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://freenginx.org/en/download.html',
		regex: /download\/freenginx-(\d+(?:\.\d+)+)\.zip/i,
	},
	urls: ['https://freenginx.org/download/freenginx-{version}.zip'],
});
