export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: [
			'https://sync.myonlinedata.net/update/v1.0/installers?customization_id=ShareSync&client_type=Sync-WindowsApp',
		],
		regex: /ShareSyncSetup-(\d+(?:\.\d+)+)/i,
	},
});
