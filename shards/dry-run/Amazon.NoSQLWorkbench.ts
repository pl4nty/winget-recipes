export default defineShard({
	strategy: 'yaml',
	yaml: {
		url: 'https://dy9cqqaswpltd.cloudfront.net/latest.yml',
		path: 'version',
	},
	urls: ['https://dy9cqqaswpltd.cloudfront.net/NoSQL%20Workbench-win-{version}.exe'],
	releaseNotes: {
		releaseNotesUrl:
			'https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/WorkbenchDocumentHistory.html',
	},
});
