export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.yealink.com/en/product-detail/usb-connect-management',
		regex: /download\/Yealink-USB-Connect\(X86\)--(\d+(?:\.\d+)+)\.msi/i,
	},
	urls: [
		'https://www.yealink.com/website-service/download/Yealink-USB-Connect(X86)--{version}.msi',
	],
});
