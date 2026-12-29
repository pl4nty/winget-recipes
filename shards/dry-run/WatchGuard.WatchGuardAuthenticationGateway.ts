export default defineShard({
	strategy: 'page-match',
	version: '{version|_|.}',
	pageMatch: {
		url: 'https://software.watchguard.com/SoftwareDownloads?current=true&familyId=a2R6S00000535EzUAI',
		regex: /(\d+(?:_\d+)+)\/WG-Authentication-Gateway_\d+(?:_\d+)+\.exe/i,
	},
	urls: [
		'https://cdn.watchguard.com/SoftwareCenter/Files/SSO_AGENT_CLIENT/{version}/WG-Authentication-Gateway_{version}.exe',
	],
});
