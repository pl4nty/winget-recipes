export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://svtplay-dl.se/archive/',
		regex: /href=["']\/download\/(\d+(?:\.\d+)+)\/svtplay-dl-amd64\.zip["']/i,
	},
	urls: ['https://svtplay-dl.se/download/{version}/svtplay-dl-amd64.zip'],
});
