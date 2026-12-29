export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://marketplace.ivanti.com/xchange/64b5b48e2ee9d6e08c3e6724/solution/663e0f991d314dc51e94fc00',
		regex: /downloads\/IvantiPackageStudio-setup-(\d+(?:\.\d+)+)\.msi/i,
	},
	urls: ['https://www.liquit.com/downloads/IvantiPackageStudio-setup-{version}.msi'],
});
