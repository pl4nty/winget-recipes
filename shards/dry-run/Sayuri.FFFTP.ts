export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ffftp',
		repo: 'ffftp',
	},
	urls: [
		'https://github.com/ffftp/ffftp/releases/download/v{version}/ffftp-v{version}-x64.msi',
		'https://github.com/ffftp/ffftp/releases/download/v{version}/ffftp-v{version}-x64.zip',
		'https://github.com/ffftp/ffftp/releases/download/v{version}/ffftp-v{version}-x86.msi',
		'https://github.com/ffftp/ffftp/releases/download/v{version}/ffftp-v{version}-x86.zip',
	],
});
