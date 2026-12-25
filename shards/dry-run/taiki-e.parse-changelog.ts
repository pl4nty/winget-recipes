export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'taiki-e',
		repo: 'parse-changelog',
	},
	urls: [
		'https://github.com/taiki-e/parse-changelog/releases/download/v{version}/parse-changelog-x86_64-pc-windows-msvc.zip',
	],
});
