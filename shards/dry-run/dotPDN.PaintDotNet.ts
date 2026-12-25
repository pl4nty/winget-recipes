export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'paintdotnet',
		repo: 'release',
	},
	urls: [
		'https://github.com/paintdotnet/release/releases/download/v{version}/paint.net.{version}.install.x64.zip',
		'https://github.com/paintdotnet/release/releases/download/v{version}/paint.net.{version}.winmsi.x64.zip',
		'https://github.com/paintdotnet/release/releases/download/v{version}/paint.net.{version}.portable.x64.zip',
		'https://github.com/paintdotnet/release/releases/download/v{version}/paint.net.{version}.install.arm64.zip',
		'https://github.com/paintdotnet/release/releases/download/v{version}/paint.net.{version}.winmsi.arm64.zip',
		'https://github.com/paintdotnet/release/releases/download/v{version}/paint.net.{version}.portable.arm64.zip',
	],
});
