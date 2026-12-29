function groovy(major: string) {
	return defineShard({
		strategy: 'sort-versions',
		sortVersions: {
			url: 'https://groovy.jfrog.io/artifactory/dist-release-local/groovy-windows-installer/',
			regex: new RegExp(String.raw`href="groovy-(${major}\.\d+\.\d+)\/"`, 'i'),
		},
		urls: [
			'https://groovy.jfrog.io/artifactory/dist-release-local/groovy-windows-installer/groovy-{version}/groovy-{version}.msi',
		],
	});
}

export default {
	'Apache.Groovy.2': groovy('2'),
	'Apache.Groovy.3': groovy('3'),
	'Apache.Groovy.4': groovy('4'),
	'Apache.Groovy.5': groovy('5'),
};
