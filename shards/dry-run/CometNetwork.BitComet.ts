export default defineShard({
	strategy: 'xml',
	xml: {
		url: 'https://update.bitcomet.com/client/bitcomet/',
		path: 'BitComet.0.AutoUpdate.0.UpdateGroupList.0.LatestDownload.0.file1.0.value',
	},
	urls: ['https://download.bitcomet.com/achive/BitComet_{version}_setup.exe'],
});
