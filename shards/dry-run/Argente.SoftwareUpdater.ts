export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://argenteutilities.com/service/updates.php?hardware=1&arquitectura=X64&hardware=0000000000000000000000000000000000000000000000000000000000000000',
		regex: /"version":\s*"(\d+(?:\.\d+)+)",\s*"installer":\s*"softwareupdaterx64"/i,
	},
	urls: [
		'https://argenteutilities.com/en/download/softwareupdaterx86',
		'https://argenteutilities.com/en/download/softwareupdaterx64',
		'https://argenteutilities.com/en/download/softwareupdaterarm64',
	],
});
