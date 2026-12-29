export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://devolutions.net/password-manager/download/',
		regex: /Setup\.Devolutions\.Cloud\.Services\.(\d+(?:\.\d+)+)\.msi/i,
	},
	urls: [
		'https://cdn.devolutions.net/download/Cloud/Services/Setup.Devolutions.Cloud.Services.{version}.msi',
	],
});
