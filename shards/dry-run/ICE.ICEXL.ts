export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://download.dataservices.theice.com/products/iceexcel/install/info',
		path: 'VERSION',
	},
	urls: [
		'https://download.dataservices.theice.com/products/iceexcel/install/ICEXL.CU.{version}.msi',
	],
});
