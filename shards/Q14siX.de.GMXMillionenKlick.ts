export default defineShard({
	strategy: 'static',
	version: { source: 'display' },
	urls: ['http://updates.q14six.de/GMX%20MillionenKlick%20-%20Setup.msi'],
	state: { source: 'value', value: '{version}' },
});
