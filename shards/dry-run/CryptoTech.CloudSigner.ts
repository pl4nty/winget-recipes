export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.cryptotech.com.pl/pomoc-techniczna/oprogramowanie/',
		regex: /CryptoCardCloudSignerv(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://www.cryptotech.com.pl/?wpdmdl=9869',
		'https://www.cryptotech.com.pl/?wpdmdl=9868',
	],
});
