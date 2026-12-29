export default defineShard({
	strategy: 'page-match',
	version: '{version|_|.}.0',
	pageMatch: {
		url: 'https://software.watchguard.com/SoftwareDownloads?current=true&familyId=a2R6S00000535EzUAI',
		regex: /(\d+(?:_\d+)+)\/WG-Authentication-Client_\d+(?:_\d+)+\.msi/i,
	},
	urls: [
		'https://cdn.watchguard.com/SoftwareCenter/Files/SSO_AGENT_CLIENT/{version}/WG-Authentication-Client_{version}.msi',
	],
});
