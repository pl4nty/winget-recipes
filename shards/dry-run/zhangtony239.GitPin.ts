export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'zhangtony239',
		repo: 'GitPin',
	},
	urls: [
		'https://github.com/zhangtony239/GitPin/releases/download/v{version}/git-pin-v{version}-windows-x86_64.zip',
	],
});
