export default defineShard({
	strategy: 'static',
	version: { source: 'display' },
	urls: ['https://update.sdl.com/packages/Studio16/16.2.10.9305/TradosStudio.msi'],
	state: { source: 'value', value: '{version}' },
});
