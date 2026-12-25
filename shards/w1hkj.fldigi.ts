export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://www.w1hkj.org/files/fldigi/',
		regex: /href="fldigi-(\d+(?:\.\d+)+)_setup\.exe"/i,
	},
	urls: [
		{
			url: 'https://www.w1hkj.org/files/fldigi/fldigi-{version}_setup.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
});
