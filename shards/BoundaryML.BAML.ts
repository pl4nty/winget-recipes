export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'BoundaryML',
		repo: 'baml',
		method: 'api-sort',
		tagRegex: /^baml-wrapper-/,
		perPage: 100,
	},
	urls: [
		'https://github.com/BoundaryML/baml/releases/download/{github.rawTag}/baml-wrapper-no-self-update-{version}-x86_64-pc-windows-msvc.zip',
		'https://github.com/BoundaryML/baml/releases/download/{github.rawTag}/baml-wrapper-no-self-update-{version}-aarch64-pc-windows-msvc.zip',
	],
});
