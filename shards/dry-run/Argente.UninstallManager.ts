export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://argenteutilities.com/service/updates.php?hardware=1&arquitectura=X64&hardware=0000000000000000000000000000000000000000000000000000000000000000',
		regex: /"version":\s*"(\d+(?:\.\d+)+)",\s*"installer":\s*"uninstallmanagerx64"/i,
	},
	urls: [
		'https://argenteutilities.com/en/download/uninstallmanagerx86',
		'https://argenteutilities.com/en/download/uninstallmanagerx64',
		'https://argenteutilities.com/en/download/uninstallmanagerarm64',
	],
});
