export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://spyshelter.com/',
		regex: /<div class="versionInfo">[\s\S]*?<div>Version (\d+(?:\.\d+)+)<\/div>/i,
	},
	urls: ['https://spyshelter.com/files/SpyShelterSetup.exe'],
	replace: true,
});
