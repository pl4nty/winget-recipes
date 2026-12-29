export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://clientdownload.catonetworks.com/public/clients/CatoBrowser.exe'],
		regex: /nterprise_browser\/(\d+(?:\.\d+)+)/i,
	},
});
