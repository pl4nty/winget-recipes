export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mvdan',
		repo: 'sh',
	},
	urls: [
		'https://github.com/mvdan/sh/releases/download/v{version}/shfmt_v{version}_windows_386.exe',
		'https://github.com/mvdan/sh/releases/download/v{version}/shfmt_v{version}_windows_amd64.exe',
	],
});
