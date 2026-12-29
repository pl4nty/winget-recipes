export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://clientdownload.catonetworks.com/public/clients/setup.msi'],
		regex: /windows\/(\d+(?:\.\d+)+)/i,
	},
});
