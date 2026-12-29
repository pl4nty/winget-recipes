export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'pravin',
		repo: 'letterlift',
	},
	urls: [
		'https://github.com/pravin/letterlift/releases/download/v{version}/letterlift-v{version}-x86_64-pc-windows-msvc.zip',
		'https://github.com/pravin/letterlift/releases/download/v{version}/letterlift-v{version}-aarch64-pc-windows-msvc.zip',
	],
});
