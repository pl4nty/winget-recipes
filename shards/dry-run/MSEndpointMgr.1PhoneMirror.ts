export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'MSEndpointMgr',
		repo: '1PhoneMirror',
	},
	urls: [
		'https://github.com/MSEndpointMgr/1PhoneMirror/releases/download/v{version}/1PhoneMirror-{version}.msi',
	],
});
