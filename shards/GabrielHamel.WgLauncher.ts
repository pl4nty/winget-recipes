export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'gabrielhamel',
		repo: 'wg-launcher',
	},
	urls: [
		'https://github.com/gabrielhamel/wg-launcher/releases/download/{version}/wg-launcher-cli-x86_64-pc-windows-msvc.zip',
	],
});
