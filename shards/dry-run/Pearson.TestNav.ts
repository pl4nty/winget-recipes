export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://download.testnav.com/installerVersions.json',
		regex: /testnav-(\d+(?:\.\d+)+)\.msi/i,
	},
	urls: ['https://download.testnav.com/_testnavinstallers/testnav-{version}.msi'],
});
