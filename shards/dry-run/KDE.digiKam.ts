export default defineShard({
	strategy: 'yaml',
	yaml: {
		url: 'https://www.digikam.org/release.yml',
		path: 'version',
	},
	urls: ['https://download.kde.org/stable/digikam/{version}/digiKam-{version}-Qt6-Win64.exe'],
});
