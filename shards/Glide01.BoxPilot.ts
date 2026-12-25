export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Glide01',
		repo: 'BoxPilot',
	},
	urls: [
		'https://github.com/Glide01/BoxPilot/releases/download/{github.rawTag}/box_pilot_gui-{version}-x86_64.msi',
	],
});
