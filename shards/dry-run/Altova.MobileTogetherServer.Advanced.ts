export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://www.altova.com/thankyou?ProductCode=TS&EditionCode=A&InstallerType=Product&Lang=multi&OperatingSystem=win32',
		regex: /MobileTogetherServerAdv_(\d+(?:[._]\d+)+)\.exe/i,
	},
	urls: [
		'https://cdn.sw.altova.com/MT_{version}/MobileTogetherServerAdv_{version}.exe',
		'https://cdn.sw.altova.com/MT_{version}/MobileTogetherServerAdv_{version}_x64.exe',
	],
});
