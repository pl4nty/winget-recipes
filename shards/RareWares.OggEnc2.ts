export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.rarewares.org/ogg-oggenc.php',
		regex: /files\/ogg\/oggenc(?<version>\d+(?:\.\d+)+)-(?<library>[\d.]+)-x64\.zip/i,
	},
	urls: [
		'https://www.rarewares.org/files/ogg/oggenc{version}-{captures.library}-x64.zip',
		'https://www.rarewares.org/files/ogg/oggenc{version}-{captures.library}-generic.zip',
	],
});
