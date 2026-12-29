export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'rizukirr',
		repo: 'apic',
	},
	urls: [
		'https://github.com/rizukirr/apic/releases/download/v{version}/apic-gui-v{version}-x86_64.msi',
	],
});
