export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'wkjarosz',
		repo: 'hdrview',
	},
	urls: [
		'https://github.com/wkjarosz/hdrview/releases/download/v{version}/HDRView-{version}-windows-x86_64.zip',
	],
});
