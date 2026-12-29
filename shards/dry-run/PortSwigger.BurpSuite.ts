export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://portswigger.net/Burp/Releases/CheckForUpdates?product=desktop&channel=Stable&version=0',
		path: 'updates.0.version',
	},
	urls: [
		'https://portswigger.net/burp/releases/download?product=desktop&version={version}&type=WindowsX64',
		'https://portswigger.net/burp/releases/download?product=desktop&version={version}&type=WindowsArm64',
	],
});
