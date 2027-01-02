export default defineShard({
	strategy: 'xml',
	xml: {
		url: 'https://mirrors.cloud.tencent.com/nexus/repository/maven-public/org/glavo/hmcl/hmcl-stable/maven-metadata.xml',
		path: 'metadata.0.versioning.0.release.0',
	},
	urls: [
		'https://mirrors.cloud.tencent.com/nexus/repository/maven-public/org/glavo/hmcl/hmcl-stable/{version}/hmcl-stable-{version}.exe',
	],
});
