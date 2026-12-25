export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://groovy.jfrog.io/artifactory/dist-release-local/groovy-windows-installer/',
		regex: /href="groovy-(5\.\d+\.\d+)\/"/i,
	},
	urls: [
		'https://groovy.jfrog.io/artifactory/dist-release-local/groovy-windows-installer/groovy-{version}/groovy-{version}.msi',
	],
});
