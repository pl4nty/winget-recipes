export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.cjmweb.net/vbindiff/',
		regex: /href="(?<file>VBinDiff-(?<version>\d+(?:\.\d+)+)_beta(?<beta>\d+))\.zip"/i,
	},
	version: '{version}-beta.{captures.beta}',
	urls: ['https://www.cjmweb.net/vbindiff/{captures.file}.zip'],
});
