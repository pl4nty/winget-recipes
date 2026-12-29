export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'display',
	},
	pageMatch: {
		url: 'https://updates.moravia-consulting.com/',
		regex: /HP_Prime_Connectivity_Kit_(\d+)\.exe/i,
	},
	urls: [
		'https://updates.moravia-consulting.com/HP_Prime_Connectivity_Kit_{version}.exe',
		'https://updates.moravia-consulting.com/HP_Prime_Connectivity_Kit_x64_{version}.exe',
		'https://updates.moravia-consulting.com/HP_Prime_Connectivity_Kit_{version}_msi.zip',
		'https://updates.moravia-consulting.com/HP_Prime_Connectivity_Kit_x64_{version}_msi.zip',
	],
});
