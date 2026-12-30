export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://repo1.maven.org/maven2/org/glavo/hmcl/hmcl-dev/maven-metadata.xml',
		regex: /<release>(\d+(?:\.\d+)+)<\/release>/i,
	},
	urls: ['https://repo1.maven.org/maven2/org/glavo/hmcl/hmcl-dev/{version}/hmcl-dev-{version}.exe'],
});
