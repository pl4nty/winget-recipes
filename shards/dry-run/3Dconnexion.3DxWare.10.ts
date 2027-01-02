export default defineShard({
	strategy: 'static',
	version: { source: 'product' },
	urls: [
		'https://download.3dconnexion.com/drivers/win/10-9-17_12AA15F0/3DxWare64_v10-9-17_b19.exe',
	],
});
