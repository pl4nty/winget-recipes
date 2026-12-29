export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://store2.myviewboard.com/uploads/AirSyncSender/updates.txt',
		regex: /AirSyncSender-(\d+(?:\.\d+)+)\.msi/i,
	},
	urls: ['https://store2.myviewboard.com/uploads/AirSyncSender/AirSyncSender-{version}.msi'],
});
