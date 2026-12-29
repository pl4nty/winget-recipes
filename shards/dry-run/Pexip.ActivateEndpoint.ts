export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: [
		'https://download.vmr.vc/public/software/endpoint-activation-desktop/latest/endpoint-activation-desktop-x64.msi',
	],
});
