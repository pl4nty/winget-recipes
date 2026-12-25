export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'idleberg',
		repo: 'ardent',
	},
	urls: [
		'https://github.com/idleberg/ardent/releases/download/v{version}/ardent-{version}-windows-x64.zip',
		'https://github.com/idleberg/ardent/releases/download/v{version}/ardent-{version}-windows-arm64.zip',
	],
});
