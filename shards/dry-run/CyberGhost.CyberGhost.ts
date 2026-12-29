export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://download.cyberghostvpn.com/windows/webinstaller/8/version.json',
		path: 'live.version',
	},
	urls: ['https://download.cyberghostvpn.com/windows/webinstaller/8/WebInstaller.exe'],
});
