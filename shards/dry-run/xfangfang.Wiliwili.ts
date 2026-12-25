export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'xfangfang',
		repo: 'wiliwili',
	},
	urls: [
		'https://github.com/xfangfang/wiliwili/releases/download/v{version}/wiliwili-Windows-x86.zip',
		'https://github.com/xfangfang/wiliwili/releases/download/v{version}/wiliwili-Windows-x86_64.zip',
		'https://github.com/xfangfang/wiliwili/releases/download/v{version}/wiliwili-Windows-arm64.zip',
	],
});
