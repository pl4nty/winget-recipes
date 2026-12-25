export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'indentapis',
		repo: 'access',
	},
	urls: [
		'https://github.com/indentapis/access/releases/download/{github.rawTag}/access_{version}_windows_amd64.zip',
	],
});
