export default defineShard({
	strategy: 'page-match',
	version: '{version|-|.}',
	pageMatch: {
		url: 'https://www.egress.com/downloads',
		regex: /egressemailprotection-(\d+(?:-\d+)+)\.msi/i,
	},
	urls: ['https://www.egress.com/hubfs/Egress%20downloads/egressemailprotection-{version}.msi'],
});
