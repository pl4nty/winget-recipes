export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'LyleMi',
		repo: 'ja3proxy',
	},
	urls: [
		'https://github.com/LyleMi/ja3proxy/releases/download/v{version}/ja3proxy-v{version}-windows-amd64.zip',
		'https://github.com/LyleMi/ja3proxy/releases/download/v{version}/ja3proxy-v{version}-windows-arm64.zip',
	],
});
