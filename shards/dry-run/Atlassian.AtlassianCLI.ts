export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://api.atlassian.com/acli/api/v1/version',
		path: 'latestVersion',
	},
	urls: [
		'https://acli.atlassian.com/windows/{version}/acli_{version}_windows_amd64.zip',
		'https://acli.atlassian.com/windows/{version}/acli_{version}_windows_arm64.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://developer.atlassian.com/cloud/acli/changelog/',
	},
});
