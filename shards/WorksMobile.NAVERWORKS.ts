export default defineShard({
	strategy: 'static',
	version: {
		source: 'file',
	},
	urls: [
		{
			url: 'https://download.worksmobile.com/k/wminst/r/naverworks/deploy_pcmsgapp_win32_exe',
			overrides: {
				Architecture: 'x86',
			},
		},
		{
			url: 'https://download.worksmobile.com/k/wminst/r/naverworks/deploy_pcmsgapp_win64_exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	state: {
		source: 'response-header',
		url: 'https://download.worksmobile.com/k/wminst/r/naverworks/deploy_pcmsgapp_win64_exe',
		header: 'last-modified',
	},
});
