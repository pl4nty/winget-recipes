export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://updates.victronenergy.com/Executables/VEConfig/VECSetup_B.exe'],
});
