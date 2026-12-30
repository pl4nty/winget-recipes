export default defineShard({
	strategy: 'static',
	version: { source: 'display' },
	urls: [
		'https://us.download.nvidia.com/Windows/9.13.0604/PhysX-9.13.0604-SystemSoftware-Legacy.msi',
	],
	state: { source: 'value', value: '{version}' },
});
