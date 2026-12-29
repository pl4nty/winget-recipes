export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://css.zohostatic.com/pulse/app/windows/latest.yml',
	},
	urls: [
		'https://css.zohostatic.com/pulse/app/windows/ZohoConnect-installer-x86-v{version}.exe',
		'https://css.zohostatic.com/pulse/app/windows/ZohoConnect-installer-x64-v{version}.exe',
	],
});
