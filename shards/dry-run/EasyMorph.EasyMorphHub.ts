export default defineShard({
	strategy: 'page-match',
	version: '{version}.0',
	pageMatch: {
		url: 'https://easymorph.com/download/all-downloads',
		regex: /dmin_Guide_v(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://easymorph.com/download/server/EMHub.Setup{version|.|}.zip'],
});
