export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://rii7.com/stopwatch/',
		regex: /assets\/file\/sw_(\d+(?:\.\d+)+)\.zip/i,
	},
	urls: ['https://rii7.com/assets/file/sw_{version}.zip'],
});
