export default defineShard({
	strategy: 'page-match',
	version: '{version}.0',
	pageMatch: {
		url: 'https://www.kinovea.org/download.html',
		regex: /Kinovea-(\d+(?:\.\d+)+)\.0\.exe/i,
	},
	urls: ['https://www.kinovea.org/setup/kinovea.{version}/{version}.0/Kinovea-{version}.0.exe'],
});
