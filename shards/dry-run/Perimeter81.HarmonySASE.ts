export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://sc1.checkpoint.com/documents/Infinity_Portal/WebAdminGuides/EN/SASE-Admin-Guide/SASE_Security/Topics/introduction/supported_devices_and_operating_systems.html',
		regex: /CheckPoint_SASE_(\d+(?:\.\d+)+)\.msi/i,
	},
	urls: [
		'https://static.perimeter81.com/agents/windows/CheckPoint_SASE_{version}.msi',
		'https://static.perimeter81.com/agents/windows/CheckPoint_SASE_{version}_arm64.msi',
	],
});
