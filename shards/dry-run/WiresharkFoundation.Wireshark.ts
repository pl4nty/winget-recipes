export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.wireshark.org/',
		regex: /Wireshark-(\d+(?:\.\d+)+)-x64\.exe/i,
	},
	urls: [
		'https://2.na.dl.wireshark.org/win64/all-versions/Wireshark-{version}-x64.exe',
		'https://2.na.dl.wireshark.org/win64/all-versions/Wireshark-{version}-x64.msi',
	],
});
