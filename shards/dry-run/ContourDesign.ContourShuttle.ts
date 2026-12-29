export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://care.contourdesign.com/t/pro-v2-and-xpress-drivers/179',
		regex: /ContourMultimedia(\d+(?:\.\d+)+)Setup\.msi/i,
	},
	urls: [
		'https://stacustomerdrverstore236.blob.core.windows.net/publicdriverstore/windows/Multimedia%20Controller/ContourMultimedia{version}Setup.msi',
	],
});
