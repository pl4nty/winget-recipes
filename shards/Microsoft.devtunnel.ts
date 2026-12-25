export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://tunnelsassetsprod.blob.core.windows.net/cli/devtunnel.exe'],
	state: {
		source: 'response-header',
		url: 'https://tunnelsassetsprod.blob.core.windows.net/cli/devtunnel.exe',
		header: 'etag',
	},
	replace: true,
});
