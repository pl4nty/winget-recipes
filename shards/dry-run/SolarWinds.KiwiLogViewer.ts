export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: [
		'https://downloads.solarwinds.com/solarwinds/Release/Kiwi-KLV/SolarWinds-Kiwi-LogViewer-Eval.zip',
	],
});
