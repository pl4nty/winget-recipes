export default defineShard({
	strategy: 'static',
	version: { source: 'product' },
	urls: ['http://downloads.globalmarinenet.com/downloads/Iridium_Pilot_Site_Survey_Tool_SST.zip'],
	state: { source: 'value', value: '{version}' },
});
