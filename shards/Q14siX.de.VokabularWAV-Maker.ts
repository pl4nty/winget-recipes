export default defineShard({
	strategy: 'static',
	version: { source: 'display' },
	urls: ['http://updates.q14six.de/Vokabular%20WAV-Maker.msi'],
	state: { source: 'value', value: '{version}' },
});
