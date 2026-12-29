export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://sonic-pi.net/',
		regex: /v(\d+(?:\.\d+)+)\/Sonic-Pi-for-Win-x64-v\d+(?:\.\d+)+\.msi/i,
	},
	urls: [
		'https://sonic-pi.net/files/releases/v{version}/Sonic-Pi-for-Win-x64-v{version}.msi',
		'https://sonic-pi.net/files/releases/v{version}/Sonic-Pi-for-Win-arm64-v{version}.msi',
	],
});
