export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://download.censoft.com/download/ttweb/',
		regex: /href="TinyTERM-Plus-for-Web-(\d+(?:\.\d+)+)\.msi"/i,
	},
	urls: ['https://download.censoft.com/download/ttweb/TinyTERM-Plus-for-Web-{version}.msi'],
});
