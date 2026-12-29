export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'rizukirr',
		repo: 'apic',
	},
	urls: [
		'https://github.com/rizukirr/apic/releases/download/v{version}/apic-v{version}-x86_64-pc-windows-msvc.zip',
	],
});
