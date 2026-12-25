export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'crystal-lang',
		repo: 'crystal',
	},
	urls: [
		'https://github.com/crystal-lang/crystal/releases/download/{version}/crystal-{version}-windows-x86_64-msvc-unsupported.zip',
		'https://github.com/crystal-lang/crystal/releases/download/{version}/crystal-{version}-windows-x86_64-msvc-unsupported.exe',
	],
});
