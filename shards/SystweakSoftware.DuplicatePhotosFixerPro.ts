export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://cdn.systweak.com/setups/dpfw/baps/dpfsetupipg_dpfw-site.exe?of=dpfsetupipg_.exe'],
	state: {
		source: 'response-header',
		url: 'https://cdn.systweak.com/setups/dpfw/baps/dpfsetupipg_dpfw-site.exe?of=dpfsetupipg_.exe',
		header: 'etag',
	},
	replace: true,
});
