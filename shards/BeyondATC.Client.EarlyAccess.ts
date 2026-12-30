export default defineShard({
	strategy: 'page-match',
	version: { source: 'product' },
	pageMatch: {
		url: 'https://www.beyondatc.net/',
		regex:
			/(?<url>[^"'\s<>]*[\d._-]+b_eab[\d._-]+b[\d._-]+c[\d._-]+f[\d._-]+f[\d._-]+f[\d._-]+b\.zip)/i,
	},
	urls: ['{captures.url}'],
	state: { source: 'value', value: '{version}' },
});
