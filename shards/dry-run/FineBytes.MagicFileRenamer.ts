export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://www.finebytes.com/mfr/update.json',
		path: 'latest',
	},
	urls: ['https://www.finebytes.com/mfr/downloads/setup_mfr_{version}-win-x64.exe'],
});
