export default defineShard({
	strategy: 'page-match',
	version: '{version}.0',
	pageMatch: {
		url: 'https://www.groeneveld-beka.com/software/',
		regex: /(?<build>\d+)\/06\/(?<part2>\d+)\/PCGINA-(?<version>\d+(?:\.\d+)+)-Setup\.zip/i,
	},
	urls: [
		'https://cdn.marketing-cloud.io/wp-content/groeneveld/uploads/{captures.build}/06/{captures.part2}/PCGINA-{version}-Setup.zip',
	],
});
