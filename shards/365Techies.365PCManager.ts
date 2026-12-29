export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://365techies.co.uk/free-pc-health-check/',
		regex: /eVersion":\s*"(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://365techies.co.uk/downloads/pcm/365-pc-manager-setup-v54.exe'],
	replace: true,
});
