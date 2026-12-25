export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://sillykoala.eu.org/?sdm_process_download=1&download_id=86'],
		regex:
			/\/wp-content\/uploads\/(?<month>\d{4}\/\d{2})\/idle-eucalyptus-install-(?<version>\d+(?:\.\d+)+)\.exe$/i,
	},
	urls: [
		{
			url: 'https://sillykoala.eu.org/wp-content/uploads/{captures.month}/idle-eucalyptus-install-{version}.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
