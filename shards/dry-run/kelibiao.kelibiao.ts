export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://kelibiao.com/downloadclient.php?type=Desktop&plat=win32',
		path: 'data.version',
	},
	urls: [
		'https://clientdownload.kelibiao.com/kelibiao-win32-{version}.zip',
		'https://clientdownload.kelibiao.com/kelibiao-win64-{version}.zip',
	],
});
