export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.groeneveld-beka.com/software/',
		regex: /(?<build>\d+)\/03\/(?<part2>\d+)\/BreakAlube-PC-GINA-V(?<version>\d+(?:\.\d+)+)\.zip/i,
	},
	urls: [
		'https://cdn.marketing-cloud.io/wp-content/groeneveld/uploads/{captures.build}/03/{captures.part2}/BreakAlube-PC-GINA-V{version}.zip',
	],
});
