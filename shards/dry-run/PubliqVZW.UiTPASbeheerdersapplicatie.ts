export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://files.uitpas.be/uitpas_browser.html',
		regex: /UiTPAS-beheerdersapplicatie-(\d+(?:\.\d+)+)\.msi/i,
	},
	urls: ['https://files.uitpas.be/uitpas_browser/UiTPAS-beheerdersapplicatie-{version}.msi'],
});
