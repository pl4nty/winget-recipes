export default defineShard({
	strategy: 'json',
	version: {
		source: 'product',
	},
	json: {
		url: 'https://www.smarttech.com/_api/SoftwareDownloadTypes?FolderID=%7B68EC019A-56BC-4E16-8464-6463C51D65D0%7D',
		path: '0.WindowsLink3',
	},
	urls: ['0.WindowsLink3'],
});
