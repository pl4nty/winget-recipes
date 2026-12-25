export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://s3.amazonaws.com/session-manager-downloads/plugin/latest/VERSION',
		regex: /^\s*(\d+(?:\.\d+)+)\s*$/i,
	},
	urls: [
		'https://s3.amazonaws.com/session-manager-downloads/plugin/{version}/windows/SessionManagerPluginSetup.exe',
	],
	releaseNotes: {
		source: 'github',
		owner: 'aws',
		repo: 'session-manager-plugin',
		tag: '{version}',
	},
});
