export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'display',
	},
	pageMatch: {
		url: 'https://smath.com/licensing/api/extensions?extensions=SMathStudio_Desktop&params=1111&editionId=ce6fd0a7-d407-473d-811c-1d9995e83fce&type=software&beta=False',
		regex: /SMathStudioDesktop\.Enterprise\.(\d+(?:[._]\d+)+)\.Setup\.msi/i,
	},
	urls: [
		'https://smath.com/files/Download/LKwAG/SMathStudioDesktop.Enterprise.{version}.Setup.msi',
	],
});
