export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://www.trillian.im/get/windows/msi/'],
		regex: /trillian-v(\d+(?:\.\d+)+)/i,
	},
});
