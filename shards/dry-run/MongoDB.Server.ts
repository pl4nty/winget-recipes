export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.mongodb.com/try/download/community',
		regex: /windows\/mongodb-windows-x86_64-(\d+(?:\.\d+)+)-signed\.msi/i,
	},
	urls: ['https://fastdl.mongodb.org/windows/mongodb-windows-x86_64-{version}-signed.msi'],
});
