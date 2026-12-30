export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://repos.rcdevs.com/direct/Plugins/',
		regex: /OpenOTP_CredentialProvider-(\d+(?:\.\d+)+)-x64\.zip/i,
	},
	urls: ['https://repos.rcdevs.com/direct/Plugins/OpenOTP_CredentialProvider-{version}-x64.zip'],
});
