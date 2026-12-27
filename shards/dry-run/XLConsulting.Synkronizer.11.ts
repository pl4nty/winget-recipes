export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://www.synkronizer.com/scripts/download11.php'],
		regex: /\/SetupSynkronizer\.(\d+(?:\.\d+)+)\.zip$/i,
	},
	urls: [
		{
			url: 'https://www.synkronizer.com/files/SetupSynkronizer.{version}.zip',
			nestedInstallerMatches: ['Synkronizer.11.'],
		},
	],
});
