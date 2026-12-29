export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://pc-api.300624.com/v2/product/check-upgrade?pid=846&client_sign={}&version=10.0.0.0&platform=win_x64',
		regex: /filmora_64bit_(\d+(?:[._]\d+)+)_full846\.exe/i,
	},
	urls: ['https://download.wondershare.com/cbs_down/filmora_64bit_{version}_full846.exe'],
});
