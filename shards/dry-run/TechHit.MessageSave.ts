export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://www.techhit.com/messagesave/download.html',
		regex: /MessageSave(\d+)_setup\.exe/i,
	},
	urls: [
		'https://www.techhit.com/download/MessageSave{version}_setup.exe',
		'https://www.techhit.com/download/MessageSave{version}_admin_setup.exe',
	],
});
