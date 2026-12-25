export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://www.effie.co/downloadfile/win'],
		regex: /download\.effie\.co\/effie\/effie_setup_(\d+(?:\.\d+)+)\.exe$/i,
	},
});
