export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://plm.sw.siemens.com/en-US/plm-components/jt/jt2go/',
		regex: /JT(\d+)Go\.zip/i,
	},
	urls: [
		'https://dl{version}.plm.automation.siemens.com/jt{version}go/installer/JT{version}Go.zip',
	],
});
