export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'display',
	},
	pageMatch: {
		url: 'https://smath.com/licensing/api/extensions?extensions=SMathStudio_Desktop&params=1111&editionId=a37cba83-b69c-4c71-9992-55ff666763bd&type=software&beta=False',
		regex: /SMathStudioDesktop\.(\d+(?:[._]\d+)+)\.Setup\.msi/i,
	},
	urls: ['https://smath.com/files/Download/g5NWh/SMathStudioDesktop.{version}.Setup.msi'],
});
