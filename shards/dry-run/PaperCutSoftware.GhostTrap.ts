export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://www.papercut.com/api/product/ghost-trap/latest/windows/'],
		regex: /ghost-trap-installer-(\d+(?:\.\d+)+)/i,
	},
});
