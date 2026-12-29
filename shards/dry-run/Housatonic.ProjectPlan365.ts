export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.projectplan365.com/PP365_WIN_INSTALLER_LIVE.txt',
		regex: /ProjectPlan_365_PC_(\d+(?:\.\d+)+)\.msi/i,
	},
	urls: [
		'https://www.projectplan365.com/download/ProjectPlanPC/365/26/ProjectPlan_365_PC_{version}.msi',
	],
});
