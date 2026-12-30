export default defineShard({
	strategy: 'redirect-match',
	version: {
		source: 'product',
	},
	redirectMatch: {
		url: ['https://pcsuite-api.vivo.com:443/version/download/windows/2.0.exe?id=286'],
		regex: /pcsuite_upgrade_v(\d+(?:[._-]\d+)*)/i,
	},
});
