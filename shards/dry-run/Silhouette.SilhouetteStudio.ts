export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.silhouetteamerica.com/silhouette-studio',
		regex: /ss\/SS_V(\d+(?:\.\d+)+)\.001_W6R\.exe/i,
	},
	urls: ['https://medias3.silhouettedesignstore.com/files/softwares/ss/SS_V{version}.001_W6R.exe'],
});
