export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['https://download.endnote.com/downloads/2025/EN2025Inst.msi'],
	state: {
		source: 'response-header',
		url: 'https://download.endnote.com/downloads/2025/EN2025Inst.msi',
		header: 'etag',
	},
	replace: true,
});
