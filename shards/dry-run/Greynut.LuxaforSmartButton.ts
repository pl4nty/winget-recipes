export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://api.luxafor.com/versioning/api/smartbutton_xk6swgg1qnfhf2l622b5jr28/latest',
		path: 'version',
	},
	urls: [
		'https://api.luxafor.com/versioning/download/smartbutton_xk6swgg1qnfhf2l622b5jr28/{version}/LuxaforSmartButton-Installer-{version}.msi',
	],
});
