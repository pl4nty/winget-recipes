export default defineShard({
	strategy: 'static',
	version: { source: 'product' },
	urls: [
		'https://zwfrance.s3.gra.perf.cloud.ovh.net/ZWCAD2026/20260828/ZWCAD_2026_Fra_Win_64bit_20260828.exe',
	],
	state: { source: 'value', value: '{version}' },
});
