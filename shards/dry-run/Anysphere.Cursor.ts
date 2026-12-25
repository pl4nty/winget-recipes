export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://cursor.com/api/download?platform=win32-x64-user&releaseTrack=stable',
		path: 'version',
	},
	urls: [
		'https://downloads.cursor.com/production/{data.commitSha}/win32/x64/user-setup/CursorUserSetup-x64-{version}.exe',
		'https://downloads.cursor.com/production/{data.commitSha}/win32/x64/system-setup/CursorSetup-x64-{version}.exe',
		'https://downloads.cursor.com/production/{data.commitSha}/win32/arm64/user-setup/CursorUserSetup-arm64-{version}.exe',
		'https://downloads.cursor.com/production/{data.commitSha}/win32/arm64/system-setup/CursorSetup-arm64-{version}.exe',
	],
});
