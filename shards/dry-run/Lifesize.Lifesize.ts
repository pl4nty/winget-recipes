export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://download.lifesizecloud.com/',
		regex: /Lifesize Setup (\d+(?:\.\d+)+)\.exe/i,
	},
	urls: [
		'https://download.lifesizecloud.com/Lifesize%20Setup%20{version}.exe',
		'https://download.lifesizecloud.com/Lifesize%20Setup%20{version}.msi',
	],
});
