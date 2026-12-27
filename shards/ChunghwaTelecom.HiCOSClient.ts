export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://gcp.nat.gov.tw/HiCOSPage.html',
		regex: /Windows版(?:<br>|\s)*\((\d+(?:\.\d+)+)\)/i,
	},
	urls: ['https://api-hisecurecdn.cdn.hinet.net/HiCOS_Client.zip'],
	replace: true,
});
