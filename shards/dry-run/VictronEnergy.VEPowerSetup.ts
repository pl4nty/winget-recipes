export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		'https://updates.victronenergy.com/feeds/ve-power-setup/windows/VEPowerSetupInstaller.exe',
	],
});
