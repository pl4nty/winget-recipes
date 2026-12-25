export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'DuckDuckStudio',
		repo: 'Chinese_git',
	},
	urls: [
		{
			url: 'https://github.com/DuckDuckStudio/Chinese_git/releases/download/v{version}/Chinese_git_Setup_v{version}.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
		{
			url: 'https://github.com/DuckDuckStudio/Chinese_git/releases/download/v{version}/Chinese_git_Setup_v{version}.exe',
			overrides: {
				Architecture: 'arm64',
			},
		},
	],
});
