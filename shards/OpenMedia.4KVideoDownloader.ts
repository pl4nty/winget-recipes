export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.4kdownload.com/downloads',
		regex: /dl\.4kdownload\.com\/app\/4kvideodownloader_(\d+\.\d+\.\d+)_x64\.msi/i,
	},
	version: {
		source: 'display',
	},
	urls: [
		'https://dl.4kdownload.com/app/4kvideodownloader_{version}.msi',
		'https://dl.4kdownload.com/app/4kvideodownloader_{version}_x64.msi',
	],
});
