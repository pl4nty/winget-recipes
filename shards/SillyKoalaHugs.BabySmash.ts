export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://sillykoala.eu.org/?sdm_process_download=1&download_id=261'],
		regex:
			/\/wp-content\/uploads\/(?<month>\d{4}\/\d{2})\/baby-smash-setup-(?<version>\d+(?:\.\d+)+)\.exe$/i,
	},
	urls: [
		{
			url: 'https://sillykoala.eu.org/wp-content/uploads/{captures.month}/baby-smash-setup-{version}.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
