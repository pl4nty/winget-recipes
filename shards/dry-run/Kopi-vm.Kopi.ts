export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'kopi-vm',
		repo: 'kopi',
	},
	urls: [
		'https://github.com/kopi-vm/kopi/releases/download/v{version}/kopi-{version}-windows-x64.msi',
		'https://github.com/kopi-vm/kopi/releases/download/v{version}/kopi-{version}-windows-arm64.msi',
	],
});
