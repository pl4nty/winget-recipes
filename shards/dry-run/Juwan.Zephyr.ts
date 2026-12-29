export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Juwan-Hwang',
		repo: 'Zephyr',
	},
	urls: [
		'https://github.com/Juwan-Hwang/Zephyr/releases/download/v{version}/Zephyr_{version}_windows-x86_64-setup-full.exe',
		'https://github.com/Juwan-Hwang/Zephyr/releases/download/v{version}/Zephyr_{version}_windows-aarch64-setup-full.exe',
	],
});
