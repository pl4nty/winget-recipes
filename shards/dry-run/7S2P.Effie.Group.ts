export default {
	'7S2P.Effie': defineShard({
		strategy: 'redirect-match',
		redirectMatch: {
			url: ['https://www.effie.pro/downloadfile/win'],
			regex: /download\.effie\.pro\/effie\/effieapp_setup_(\d+(?:\.\d+)+)\.exe$/i,
		},
	}),
	'7S2P.Effie.CN': defineShard({
		strategy: 'redirect-match',
		redirectMatch: {
			url: ['https://www.effie.co/downloadfile/win'],
			regex: /download\.effie\.co\/effie\/effie_setup_(\d+(?:\.\d+)+)\.exe$/i,
		},
	}),
};
