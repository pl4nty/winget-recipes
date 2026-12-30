export default defineShard({
	strategy: 'page-match',
	version: '{version|-|.}',
	pageMatch: {
		url: 'https://archive.synology.com/download/Utility/SurveillanceStationClient',
		regex: /SurveillanceStationClient\/(\d+(?:\.\d+)+-\d+)"/i,
	},
	urls: [
		'https://global.synologydownload.com/download/Utility/SurveillanceStationClient/{version}/Windows/x86_64/Synology%20Surveillance%20Station%20Client-{version}_x64.exe',
	],
});
