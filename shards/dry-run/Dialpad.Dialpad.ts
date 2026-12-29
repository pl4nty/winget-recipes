export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://download.dialpad.com/win32/x64/RELEASES',
		regex: /dialpad-(\d+(?:\.\d+)+)-full/i,
	},
	urls: [
		'https://download.dialpad.com/win32/ia32/DialpadSetup-{version}.exe',
		'https://download.dialpad.com/win32/x64/DialpadSetup-{version}_x64.exe',
	],
});
