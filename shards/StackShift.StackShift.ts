export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'stackshiftCloud',
		repo: 'stackshift-cli',
	},
	urls: [
		'https://github.com/stackshiftCloud/stackshift-cli/releases/download/v{version}/stackshift_windows_arm64.zip',
		'https://github.com/stackshiftCloud/stackshift-cli/releases/download/v{version}/stackshift_windows_amd64.zip',
	],
});
