export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://support.ringcentral.com/download.html',
		regex: /ersalPlugin-(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://app.ringcentral.com/download/vdi/RingCentral-App-VdiUniversalPlugin-{version}.msi',
	],
});
