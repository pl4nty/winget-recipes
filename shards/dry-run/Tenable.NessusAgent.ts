export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'display',
	},
	pageMatch: {
		url: 'https://www.tenable.com/downloads/api/v2/pages/nessus-agents',
		regex: /NessusAgent-(\d+(?:[._]\d+)+)-x64\.msi/i,
	},
	urls: [
		'https://www.tenable.com/downloads/api/v2/pages/nessus-agents/files/NessusAgent-{version}-x64.msi',
	],
});
