export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://education.lego.com/page-data/en-us/downloads/retiredproducts/wedo-2/software/page-data.json',
		regex: /WeDo2_Full_(\d+(?:\.\d+)+)_Global_WIN10\.exe/i,
	},
	urls: [
		'https://education.lego.com/_/downloads/WeDo2_Full_{version}_Global_WIN10.exe',
		'https://legoeducation.cn/_/downloads/WeDo2_Full_{version}_Global_WIN10.exe',
	],
});
