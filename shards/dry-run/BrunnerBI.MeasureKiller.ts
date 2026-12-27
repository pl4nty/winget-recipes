export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://www.measurekiller.com/downloads/',
		regex: /href="(\d+(?:\.\d+)+)\/"/i,
	},
	urls: [
		{
			url: 'https://www.measurekiller.com/downloads/{version}/Measure_Killer_Setup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
