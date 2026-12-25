export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'alibaba',
		repo: 'open-code-review',
	},
	urls: [
		'https://github.com/alibaba/open-code-review/releases/download/v{version}/opencodereview-windows-amd64.exe',
		'https://github.com/alibaba/open-code-review/releases/download/v{version}/opencodereview-windows-arm64.exe',
	],
});
