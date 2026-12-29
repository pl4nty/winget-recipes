export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.symprex.com/email-signature-manager/download/',
		regex: /v5\/SignAgent-(\d+(?:\.\d+)+)\.msi/i,
	},
	urls: ['https://download.symprex.com/email-signature-manager/agent/v5/SignAgent-{version}.msi'],
});
