export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'skhell',
		repo: 'visio-to-drawio',
	},
	urls: [
		'https://github.com/skhell/visio-to-drawio/releases/download/v{version}/visiodrawio_{version}_windows_arm64.zip',
		'https://github.com/skhell/visio-to-drawio/releases/download/v{version}/visiodrawio_{version}_windows_amd64.zip',
	],
});
