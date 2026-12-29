export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://itsio.de/vpn/download/ITSIO-SecureVPN.msi'],
		regex: /ITSIO-SecureVPN-(\d+(?:\.\d+)+)/i,
	},
});
