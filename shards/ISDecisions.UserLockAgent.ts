export default defineShard({
	strategy: 'static',
	version: { source: 'display' },
	urls: [
		'https://cdn.isdecisions.com/Download/UL12.2/UlAgent_x64-v1220160.msi',
		'https://cdn.isdecisions.com/Download/UL12.2/UlAgent_x86-v1220160.msi',
	],
	state: { source: 'value', value: '{version}' },
});
