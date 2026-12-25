export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://sigrok.org/download/binary/pulseview/',
		regex: /pulseview-(\d+(?:\.\d+)+)-64bit-static-release-installer\.exe"/i,
	},
	urls: [
		'https://sigrok.org/download/binary/pulseview/pulseview-{version}-32bit-static-release-installer.exe',
		'https://sigrok.org/download/binary/pulseview/pulseview-{version}-64bit-static-release-installer.exe',
	],
});
