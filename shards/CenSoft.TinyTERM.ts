export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://download.censoft.com/download/windows/TinyTERM/',
		regex: /href="TinyTERM-(\d+(?:\.\d+)+)\.msi"/i,
	},
	urls: ['https://download.censoft.com/download/windows/TinyTERM/TinyTERM-{version}.msi'],
});
