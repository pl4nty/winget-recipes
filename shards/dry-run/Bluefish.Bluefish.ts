export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://www.bennewitz.com/bluefish/stable/binaries/windows_x64/?C=N;O=D;V=1;P=*.exe;F=0',
		regex: /href=["']Bluefish%20(\d+(?:\.\d+)+)%20Setup\.exe["']/i,
	},
	urls: [
		'https://www.bennewitz.com/bluefish/stable/binaries/windows_x64/Bluefish%20{version}%20Setup.exe',
	],
});
