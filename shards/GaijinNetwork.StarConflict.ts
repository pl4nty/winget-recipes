export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://yupmaster.gaijinent.com/launcher/current.php?id=StarConflictLauncher'],
		regex: /\/starconf_launcher_(?<version>\d+(?:\.\d+)+)\.exe$/i,
	},
	urls: ['https://aws-yup-distr-01.gaijinent.com/starconf_launcher_{version}.exe'],
});
