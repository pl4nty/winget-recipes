export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		{
			url: 'https://download.lenovo.com/pccbbs/thinkvantage_en/metroapps/Vantage/LenovoCommercialVantage_20.2506.39.0_v17.zip',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl:
			'https://download.lenovo.com/pccbbs/thinkvantage_en/metroapps/Vantage/Lenovo_Commercial_Vantage_Release_Notes_20.2506.39.0_v2.pdf',
	},
	state: {
		source: 'value',
		value: '{version}',
	},
});
