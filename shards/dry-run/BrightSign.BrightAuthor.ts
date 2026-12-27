export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://brightsign-builds.s3.us-east-1.amazonaws.com/web/bs-download-versions.json',
		path: 'general.bac.version',
	},
	urls: ['general.bac.link'],
	releaseNotes: {
		releaseNotesUrl: 'https://docs.brightsign.biz/space/DOC/1593245719/BrightAuthor+(Legacy)+5.x',
	},
});
