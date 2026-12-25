export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://mobisystems.com/api/download?platformId=windows&product=mobipdf&msix=1'],
		regex:
			/com\.mobisystems\.windows\.appx\.mobipdf\/(?<build>\d+(?:\.\d+)+)\/full\/MobiPDF\.Package_(?<version>\d+(?:\.\d+)+)_x64\.msix/i,
	},
	urls: [
		'https://cfg.mobisystems.com/update/com.mobisystems.windows.appx.mobipdf/{captures.build}/full/MobiPDF.Package_{version}_x64.msix',
	],
});
