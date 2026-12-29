export default defineShard({
	strategy: 'page-match',
	version: '{version}.0',
	pageMatch: {
		url: 'https://www.airsquirrels.com/reflector/release-notes/windows',
		regex: />Version\s*(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://download.airsquirrels.com/Reflector4/Windows/Reflector-{version}-32.msi',
		'https://download.airsquirrels.com/Reflector4/Windows/Reflector-{version}-64.msi',
	],
});
