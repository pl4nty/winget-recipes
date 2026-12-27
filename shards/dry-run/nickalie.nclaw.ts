export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'nickalie',
		repo: 'nclaw',
	},
	urls: [
		'https://github.com/nickalie/nclaw/releases/download/v{version}/nclaw_{version}_windows_amd64.zip',
	],
});
