export default defineShard({
	strategy: 'github-release',
	github: {
		owner: '0x7c13',
		repo: 'Notepads',
	},
	urls: [
		'https://github.com/0x7c13/Notepads/releases/download/v{version}/Notepads_{version}_x86_x64_arm64.msixbundle',
	],
});
