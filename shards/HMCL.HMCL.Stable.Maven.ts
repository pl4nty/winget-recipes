export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://repo1.maven.org/maven2/org/glavo/hmcl/hmcl-stable/3.6.18/',
		regex: /-stable\/(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://repo1.maven.org/maven2/org/glavo/hmcl/hmcl-stable/{version}/hmcl-stable-{version}.exe',
	],
});
