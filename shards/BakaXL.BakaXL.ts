export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://api.baka.zone/api/v3/release/stable/latest',
		path: 'version',
	},
	urls: [
		'https://cnb.cool/BakaXL/BakaXL/-/releases/download/{version}/bakaxl-{version}-windows-x86_64.exe',
	],
});
