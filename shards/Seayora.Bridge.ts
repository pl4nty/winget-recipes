export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://seayora.com/api/cameras/bridge/downloads',
		path: 'version',
	},
	urls: ['https://seayora.com/api/cameras/bridge/download/seayora-bridge-{version}.zip'],
});
