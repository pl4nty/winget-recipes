export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://download.once.work/floweb-latest.json',
		path: 'version',
	},
	urls: ['https://download.once.work/Floweb_latest_x64-setup.exe'],
});
