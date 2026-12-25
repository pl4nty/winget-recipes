export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'CemuUser8',
		repo: 'mouse2joystick_custom_CEMU',
	},
	urls: [
		'https://github.com/CemuUser8/mouse2joystick_custom_CEMU/releases/download/{github.rawTag}/mouse2joystick_custom_CEMU.zip',
	],
});
