export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://www.effie.pro/downloadfile/win'],
		regex: /download\.effie\.pro\/effie\/effieapp_setup_(\d+(?:\.\d+)+)\.exe$/i,
	},
});
