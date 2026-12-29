export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sappho192',
		repo: 'gn-text',
	},
	urls: [
		'https://github.com/sappho192/gn-text/releases/download/v{version}/gn-text_{version}_windows_amd64.zip',
		'https://github.com/sappho192/gn-text/releases/download/v{version}/gn-text_{version}_windows_arm64.zip',
	],
});
