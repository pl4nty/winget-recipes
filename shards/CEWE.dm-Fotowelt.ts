export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: [
		'https://dls.photoprintit.com/api/getClient/1320-de_DE/hps/x_x_x_x_1320_x_01320-GWOzcPEqitmof/windows',
	],
	state: {
		source: 'response-header',
		url: 'https://dls.photoprintit.com/api/getClient/1320-de_DE/hps/x_x_x_x_1320_x_01320-GWOzcPEqitmof/windows',
		header: 'content-length',
	},
	replace: true,
});
