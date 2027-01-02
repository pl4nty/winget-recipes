export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		'https://dooray.cdn.toastoven.net/win-x64/DoorayMessengerSetup-x64.exe',
		'https://dooray.cdn.toastoven.net/win-x86/DoorayMessengerSetup-x86.exe',
	],
	state: {
		source: 'response-header',
		url: 'https://dooray.cdn.toastoven.net/win-x86/DoorayMessengerSetup-x86.exe',
		header: 'etag',
	},
	replace: true,
});
