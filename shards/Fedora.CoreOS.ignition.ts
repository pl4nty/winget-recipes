export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'coreos',
		repo: 'ignition',
	},
	urls: [
		'https://github.com/coreos/ignition/releases/download/{github.rawTag}/ignition-validate-x86_64-pc-windows-gnu.exe',
	],
});
