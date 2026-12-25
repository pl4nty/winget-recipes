export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'hellobertrand',
		repo: 'zxc',
	},
	urls: [
		'https://github.com/hellobertrand/zxc/releases/download/v{version}/zxc-{version}-windows-x86_64.zip',
	],
});
