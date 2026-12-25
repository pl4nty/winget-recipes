export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'casey',
		repo: 'intermodal',
	},
	urls: [
		'https://github.com/casey/intermodal/releases/download/{github.rawTag}/imdl-v{version}-aarch64-pc-windows-msvc.zip',
		'https://github.com/casey/intermodal/releases/download/{github.rawTag}/imdl-v{version}-x86_64-pc-windows-msvc.zip',
	],
});
