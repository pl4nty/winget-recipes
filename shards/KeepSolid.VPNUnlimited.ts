export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://www.vpnunlimited.com/api/keepsolid/vpn-download?platform=windows'],
		regex: /\/soft\/vpn\/Win\/VPN_Unlimited_v?(\d+(?:[._]\d+)+)\.exe$/i,
	},
	version: '{version|_|.}',
});
