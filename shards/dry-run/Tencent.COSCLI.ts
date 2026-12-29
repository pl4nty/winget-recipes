export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tencentyun',
		repo: 'coscli',
	},
	urls: [
		{
			url: 'https://github.com/tencentyun/coscli/releases/download/v{version}/coscli-v{version}-windows-386.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
});
