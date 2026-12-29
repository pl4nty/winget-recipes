export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://thestempedia.com/product/pictoblox/download-pictoblox/windows-64-bit/primary/'],
		regex: /PictoBlox-Setup-(\d+(?:\.\d+)+)/i,
	},
});
