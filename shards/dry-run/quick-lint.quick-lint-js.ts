export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'quick-lint',
		repo: 'quick-lint-js',
	},
	urls: [
		'https://c.quick-lint-js.com/releases/{version}/windows/quick-lint-js.msix',
		'https://c.quick-lint-js.com/releases/{version}/manual/windows-x86.zip',
		'https://c.quick-lint-js.com/releases/{version}/manual/windows.zip',
		'https://c.quick-lint-js.com/releases/{version}/manual/windows-arm.zip',
		'https://c.quick-lint-js.com/releases/{version}/manual/windows-arm64.zip',
	],
});
