export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		'https://download.worksmobile.com/k/wminst/r/naverworks/deploy_addon_win64_exe',
		'https://download.worksmobile.com/k/wminst/r/naverworks/deploy_addon_win32_exe',
	],
	state: {
		source: 'response-header',
		url: 'https://download.worksmobile.com/k/wminst/r/naverworks/deploy_addon_win64_exe',
		header: 'etag',
	},
});
