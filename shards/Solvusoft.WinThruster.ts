export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		'https://www.solvusoft.com/file-downloads/builds/static_delivery/installers/winthruster/avq/build_012621/Setup_WinThruster_2021.exe',
	],
	state: {
		source: 'response-header',
		url: 'https://www.solvusoft.com/file-downloads/builds/static_delivery/installers/winthruster/avq/build_012621/Setup_WinThruster_2021.exe',
		header: 'etag',
	},
});
