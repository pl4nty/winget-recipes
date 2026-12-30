export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://devolutions.net/download-center/',
		regex: /Devolutions\.PasswordManager\.(\d+(?:\.\d+)+)-x64\.msi/i,
	},
	urls: ['https://cdn.devolutions.net/download/Devolutions.PasswordManager.{version}-x64.msi'],
});
