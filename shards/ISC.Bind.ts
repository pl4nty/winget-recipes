export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://downloads.isc.org/isc/bind9/',
		regex: /href="(\d+\.\d+\.\d+)\/"/i,
	},
	urls: ['https://downloads.isc.org/isc/bind9/{version}/BIND{version}.x64.zip'],
});
