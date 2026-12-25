export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ellipse-software',
		repo: 'bast',
	},
	urls: [
		'https://github.com/ellipse-software/bast/releases/download/v{version}/bast_{version}_windows_amd64.zip',
		'https://github.com/ellipse-software/bast/releases/download/v{version}/bast_{version}_windows_arm64.zip',
	],
});
