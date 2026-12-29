export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://cloud.pix4d.com/download_release/pix4dmatic/latest/windows'],
		regex: /Pix4Dmatic-(\d+(?:\.\d+)+)/i,
	},
});
