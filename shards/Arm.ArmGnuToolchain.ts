export default defineShard({
	strategy: 'static',
	version: { source: 'product' },
	urls: [
		'https://developer.arm.com/-/media/Files/downloads/gnu/12.2.mpacbti-rel1/binrel/arm-gnu-toolchain-12.2.mpacbti-rel1-mingw-w64-i686-arm-none-eabi.exe',
	],
	state: { source: 'value', value: '{version}' },
});
