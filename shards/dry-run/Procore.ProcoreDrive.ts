export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://procore-drive.s3.amazonaws.com/RELEASES',
		path: 'releases.0.version',
	},
	urls: ['https://procore-drive.s3.amazonaws.com/ProcoreDriveSetup.exe'],
});
