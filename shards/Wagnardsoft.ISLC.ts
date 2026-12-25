export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://www.wagnardsoft.com/intelligent-standby-list-cleaner-islc',
		regex: /alt="Download Intelligent standby list cleaner \(ISLC\) (\d+(?:\.\d+)+)"/i,
	},
	urls: ['https://download.wagnardsoft.com/ISLC/ISLC%20v{version}_setup.exe'],
});
