export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://coinetic.io/download/version.json',
		path: 'version',
	},
	urls: ['https://coinetic.io/download/{version}/CoineticSetup.exe'],
	releaseNotes: { releaseNotesUrl: 'https://coinetic.io/trust' },
});
