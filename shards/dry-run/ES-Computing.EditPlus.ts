export default defineShard({
	strategy: 'page-match',
	version: '{captures.major}.{captures.minor}.{captures.build}.0',
	pageMatch: {
		url: 'https://editplus.com/download.html',
		regex: /epp(?<major>\d)(?<minor>\d)0_0*(?<build>\d+)_64bit\.exe/i,
	},
	urls: [
		'https://www.editplus.com/ftp/epp{captures.major}{captures.minor}0_0{captures.build}_64bit.exe',
		'https://www.editplus.com/ftp/epp{captures.major}{captures.minor}0_0{captures.build}_arm.exe',
	],
});
