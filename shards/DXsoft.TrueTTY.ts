export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://www.dxsoft.com/truetty.zip'],
		regex: /\/download\/trtty(?<build>\d+)\.zip$/i,
	},
	version: {
		source: 'display',
	},
	urls: [
		{
			url: 'https://www.dxsoft.com/download/trtty{captures.build}.zip',
			nestedInstallerMatches: ['setup.exe'],
		},
	],
});
