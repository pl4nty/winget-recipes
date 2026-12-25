export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tg123',
		repo: 'oci-to-wsl',
	},
	urls: [
		'https://github.com/tg123/oci-to-wsl/releases/download/v{version}/oci-to-wsl_windows_x86_64.zip',
		'https://github.com/tg123/oci-to-wsl/releases/download/v{version}/oci-to-wsl_windows_arm64.zip',
	],
});
