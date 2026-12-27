export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'VirtusLab',
		repo: 'scala-cli',
	},
	urls: [
		{
			url: 'https://github.com/VirtusLab/scala-cli/releases/download/v{version}/scala-cli-x86_64-pc-win32.msi',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
