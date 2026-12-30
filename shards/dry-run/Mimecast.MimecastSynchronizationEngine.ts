export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://mimecastsupport.zendesk.com/api/v2/help_center/en-us/articles/36587212390291.json',
		regex: /attachments\/token\/(?<token>\w+)\/\?name=install-mse-v(?<version>\d+(?:\.\d+)+)\.zip/,
	},
	urls: [
		'https://mimecastsupport.zendesk.com/attachments/token/{captures.token}/?name=install-mse-v{version}.zip',
	],
});
