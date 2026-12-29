export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://yupmaster-proxy-02.gaijin.net/launcher/current.php?id=CuisineRoyaleLauncher'],
		regex: /\.gaijinent\.com\/cr_launcher_(\d+(?:\.\d+)+)\.exe(?:\?|$)/i,
	},
	urls: [
		{
			url: 'https://aws-yup-distr-03.gaijinent.com/cr_launcher_{version}.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
});
