export default defineShard({
	strategy: 'static',
	version: { source: 'product' },
	urls: ['http://downloads.globalmarinenet.com/downloads/Rel_AO10003.zip'],
	state: { source: 'value', value: '{version}' },
});
