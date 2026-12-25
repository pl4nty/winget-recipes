export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'git-for-windows',
		repo: 'build-extra',
		method: 'api-sort',
		tagRegex: /^git-sdk-/,
	},
	urls: [
		{
			url: 'https://github.com/git-for-windows/build-extra/releases/download/{github.rawTag}/git-sdk-installer-{version}-32.7z.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
		{
			url: 'https://github.com/git-for-windows/build-extra/releases/download/{github.rawTag}/git-sdk-installer-{version}-64.7z.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
