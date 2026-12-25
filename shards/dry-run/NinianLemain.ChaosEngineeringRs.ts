export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Ninian-Lemain',
		repo: 'chaos-engineering-rs',
	},
	urls: [
		'https://github.com/Ninian-Lemain/chaos-engineering-rs/releases/download/v{version}/chaos-v{version}-x86_64-pc-windows-msvc.zip',
	],
});
