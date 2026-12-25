export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'backendsystems',
		repo: 'nibble',
	},
	urls: [
		'https://github.com/backendsystems/nibble/releases/download/v{version}/nibble_windows_amd64.zip',
		'https://github.com/backendsystems/nibble/releases/download/v{version}/nibble_windows_arm64.zip',
	],
});
