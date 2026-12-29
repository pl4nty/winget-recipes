export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://excire.com/trial/',
		regex: /Aktuelle Version<\/dt><dd>([\d.]+)</i,
	},
	urls: ['https://www.excire.com/downloads/excire-foto/ExcireFoto-{version}-x64.exe'],
});
