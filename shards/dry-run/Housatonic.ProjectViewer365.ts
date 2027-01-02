export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://projectviewercentral.com/download/',
		regex: /26\/ProjectViewer_365_PC_(\d+(?:\.\d+)+)\.msi/i,
	},
	urls: [
		'https://projectviewercentral.com/download/ProjectViewerPC/365/26/ProjectViewer_365_PC_{version}.msi',
	],
});
