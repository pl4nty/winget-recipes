export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.ectdviewer.com/download/',
		regex: /Setup_ROSETTA_eCTD_Viewer_(\d+(?:\.\d+)+)\.msi/i,
	},
	urls: [
		'https://www.ectdviewer.com/Rosetta/phoenix/download/desktop/R661/6u2QEP/Setup_ROSETTA_eCTD_Viewer_{version}.msi',
	],
});
