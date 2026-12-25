export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://cdn.pwm.jumpcloud.com/DA/release/latest.yml',
	},
	urls: ['https://cdn.pwm.jumpcloud.com/DA/release/JumpCloud-Password-Manager-{version}.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://jumpcloud.com/support/whats-new-password-manager-desktop-app',
	},
});
