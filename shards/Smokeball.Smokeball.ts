export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://sb-installer-au.smokeball.com/SmokeballOfficeInstaller/version.txt',
		regex: /^([\d.]+)/i,
	},
	urls: [
		'https://sb-installer-au.smokeball.com/SmokeballOfficeInstaller/{version}/net8-setup-{version}.exe',
	],
});
