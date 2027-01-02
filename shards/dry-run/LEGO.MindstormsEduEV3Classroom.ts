export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://education.lego.com/page-data/en-us/downloads/mindstorms-ev3/software/page-data.json',
		regex: /EV3_Classroom_Windows_(\d+(?:\.\d+)+)_Global\.msi/i,
	},
	urls: [
		'https://education.lego.com/_/downloads/EV3_Classroom_Windows_{version}_Global.msi',
		'https://legoeducation.cn/_/downloads/EV3_Classroom_Windows_{version}_Global.msi',
	],
});
