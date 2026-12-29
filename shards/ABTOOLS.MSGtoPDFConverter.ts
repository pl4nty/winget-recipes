export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://getabtools.com/msg-to-pdf/',
		regex: /-Converter-(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://downloads.getabtools.com/releases/msg-to-pdf/{version}/MSG%20to%20PDF%20Converter.zip',
	],
});
