export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'nouli-ai',
		repo: 'nouli',
	},
	urls: [
		'https://github.com/nouli-ai/nouli/releases/download/v{version}/nouli-{version}-x86_64-pc-windows-msvc.zip',
		'https://github.com/nouli-ai/nouli/releases/download/v{version}/nouli-{version}-aarch64-pc-windows-msvc.zip',
	],
});
