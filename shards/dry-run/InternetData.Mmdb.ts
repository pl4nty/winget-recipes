export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'internetdata',
		repo: 'mmdb',
	},
	urls: [
		'https://github.com/internetdata/mmdb/releases/download/v{version}/mmdb_{version}_windows_386.zip',
		'https://github.com/internetdata/mmdb/releases/download/v{version}/mmdb_{version}_windows_amd64.zip',
		'https://github.com/internetdata/mmdb/releases/download/v{version}/mmdb_{version}_windows_arm64.zip',
	],
});
