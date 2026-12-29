export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ejfkdev',
		repo: 'dns',
	},
	urls: [
		'https://github.com/ejfkdev/dns/releases/download/v{version}/dns-{version}-x86_64-pc-windows-msvc.exe',
	],
});
