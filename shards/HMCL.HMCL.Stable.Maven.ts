export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://repo1.maven.org/maven2/org/glavo/hmcl/hmcl-stable/maven-metadata.xml',
		regex: /<release>(\d+(?:\.\d+)+)<\/release>/i,
	},
	urls: [
		'https://repo1.maven.org/maven2/org/glavo/hmcl/hmcl-stable/{version}/hmcl-stable-{version}.exe',
	],
});
