export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://www.synology.com/api/releaseNote/findChangeLog?identify=EvidenceIntegrityAuthenticator&lang=en-us',
		path: 'info.versions..all_versions.0.version',
	},
	urls: [
		'https://global.download.synology.com/download/Utility/EvidenceIntegrityAuthenticator/{version}/Windows/SynologyEIAuthenticator-{version}.exe',
	],
});
