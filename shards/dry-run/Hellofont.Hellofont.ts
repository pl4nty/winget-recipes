export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.hellofont.cn/api/system/client-version',
		regex: /,"Version":"(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://download.hellofont.cn/Client/Release/channels/official/1-windows/字由%20Setup%20{version}.exe',
	],
});
