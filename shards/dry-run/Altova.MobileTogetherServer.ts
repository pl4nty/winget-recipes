export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://www.altova.com/thankyou?ProductCode=TS&EditionCode=Z&InstallerType=Product&Lang=multi&OperatingSystem=win32',
		regex: /MobileTogetherServer_(\d+(?:[._]\d+)+)\.exe/i,
	},
	urls: [
		'https://cdn.sw.altova.com/MT_{version}/MobileTogetherServer_{version}.exe',
		'https://cdn.sw.altova.com/MT_{version}/MobileTogetherServer_{version}_x64.exe',
	],
});
