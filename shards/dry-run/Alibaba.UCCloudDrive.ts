export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://pdds.ucweb.com/download/stfile/iiomprniiijmikqpd/'],
		regex: /UCCloudDrive-(\d+(?:\.\d+)+)/i,
	},
});
