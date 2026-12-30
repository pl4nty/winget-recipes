export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://e.seewo.com/download/file?code=SeewoIotManageWebApp'],
		regex: /SeewoIotManageWebApp_(\d+(?:\.\d+)+)/i,
	},
});
