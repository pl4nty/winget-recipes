export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://curve-series.com/download/',
		regex: /curveseries(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://www.c3excel.com/datalink/Downloads/curveseries{version}.exe'],
});
