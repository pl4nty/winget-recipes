export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://capnproto.org/install.html',
		regex: /capnproto-c\+\+-win32-(?<version>\d+(?:\.\d+)+)\.zip/i,
	},
	urls: ['https://capnproto.org/capnproto-c++-win32-{version}.zip'],
});
