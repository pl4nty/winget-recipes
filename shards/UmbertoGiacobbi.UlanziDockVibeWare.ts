export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'umbertotechnopreneur',
		repo: 'ulanzi-dock',
		tagRegex: /-stable$/,
	},
	urls: [
		'https://github.com/umbertotechnopreneur/ulanzi-dock/releases/download/{github.rawTag}/ulanzi-dock-vibeware-v{version}-stable-windows-x64.zip',
		'https://github.com/umbertotechnopreneur/ulanzi-dock/releases/download/{github.rawTag}/ulanzi-dock-vibeware-v{version}-stable-windows-arm64.zip',
	],
});
