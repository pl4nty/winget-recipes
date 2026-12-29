export default defineShard({
	strategy: 'json',
	version: {
		source: 'display',
	},
	json: {
		url: 'https://updatesservice-p-xx-ue1.bluebeam.com/api/ProductUpdates',
		method: 'post',
		body: {
			Version: '21.1.0',
			Is32Bit: false,
		},
		path: 'update.version',
	},
	urls: [
		'https://downloads.bluebeam.com/software/downloads/{version}/MSIBluebeamRevu{version}x64.zip',
	],
});
