export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://cloud.pix4d.com/download_release/pix4dsurvey/latest/windows'],
		regex: /Pix4Dsurvey-(\d+(?:\.\d+)+)/i,
	},
});
