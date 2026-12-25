export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mtrojnar',
		repo: 'osslsigncode',
	},
	urls: [
		'https://github.com/mtrojnar/osslsigncode/releases/download/{version}/osslsigncode-{version}-windows-amd64.zip',
	],
});
