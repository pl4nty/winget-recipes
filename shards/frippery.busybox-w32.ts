export default defineShard({
	strategy: 'static',
	version: { source: 'product' },
	urls: [
		'https://frippery.org/files/busybox/busybox-w32-FRP-5579-g5749feb35.exe',
		'https://frippery.org/files/busybox/busybox-w64-FRP-5579-g5749feb35.exe',
		'https://frippery.org/files/busybox/busybox-w64a-FRP-5579-g5749feb35.exe',
	],
	state: { source: 'value', value: '{version}' },
});
