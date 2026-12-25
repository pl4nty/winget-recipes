export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://ftp.osuosl.org/pub/freedroid/',
		regex: /href="freedroidRPG-(\d+(?:\.\d+)+)\/"/i,
	},
	urls: [
		'https://ftp.osuosl.org/pub/freedroid/freedroidRPG-{version}/freedroidRPG-{version}-win32-x86-64.exe',
	],
});
