export default defineShard({
	strategy: 'static',
	version: { source: 'product' },
	urls: [
		'https://db.skdata.no:5522/api/Update/GetSpecificVersion?ProjectName=ORM.CORE&versionNR=2024250401',
	],
	state: { source: 'value', value: '{version}' },
});
