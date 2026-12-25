export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://yupmaster.gaijinent.com/launcher/current.php?id=WarThunderLauncher'],
		regex: /\/wt_launcher_(?<version>\d+(?:\.\d+)+)\.exe$/i,
	},
	urls: [
		{
			url: 'https://cdnnow-distr.gaijinent.com/wt_launcher_{version}.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
