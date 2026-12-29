export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'metinata',
		repo: 'notify-send',
	},
	urls: [
		'https://github.com/metinata/notify-send/releases/download/v{version}/notify-send-x86_64-pc-windows-msvc.zip',
		'https://github.com/metinata/notify-send/releases/download/v{version}/notify-send-aarch64-pc-windows-msvc.zip',
	],
});
