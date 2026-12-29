export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://www.winxdvd.com/winxvideo-ai/upgrade/version-update.json',
		path: 'version',
	},
	urls: ['https://www.winxdvd.com/download/winxvideo-ai.exe'],
});
