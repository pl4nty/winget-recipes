export default defineShard({
	strategy: 'static',
	version: { source: 'product' },
	urls: ['https://files.gamebanana.com/mods/fnf_-_hex_the_weekend_update_d11_patch_.zip'],
	state: { source: 'value', value: '{version}' },
});
