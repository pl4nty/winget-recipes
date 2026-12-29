export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Ariazonaa',
		repo: 'paping',
	},
	urls: [
		'https://github.com/Ariazonaa/paping/releases/download/v{version}/paping-{version}-x86_64-pc-windows-msvc.zip',
		'https://github.com/Ariazonaa/paping/releases/download/v{version}/paping-{version}-aarch64-pc-windows-msvc.zip',
	],
});
