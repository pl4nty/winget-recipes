export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	state: {
		source: 'value',
		value: '{version}',
	},
	urls: ['https://download.kakaowork.com/client/win/prod/release/KakaoWork_Setup.exe'],
});
