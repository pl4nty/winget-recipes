export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'okuflow',
		repo: 'oku_read_public',
	},
	urls: [
		'https://github.com/okuflow/oku_read_public/releases/download/v{version}/OkuRead-{version}-x64.msi',
		'https://github.com/okuflow/oku_read_public/releases/download/v{version}/OkuRead-{version}-arm64.msi',
	],
});
