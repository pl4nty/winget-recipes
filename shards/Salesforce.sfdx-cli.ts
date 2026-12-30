export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://registry.npmjs.org/sfdx-cli/latest',
		path: 'version',
	},
	urls: ['https://developer.salesforce.com/media/salesforce-cli/sfdx/channels/stable/sfdx-x64.exe'],
	replace: true,
});
