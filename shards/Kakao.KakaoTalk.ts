export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		{
			url: 'https://app-pc.kakaocdn.net/talk/win32/KakaoTalk_Setup.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
		{
			url: 'https://app-pc.kakaocdn.net/talk/win32/x64/KakaoTalk_Setup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	state: {
		source: 'response-header',
		url: 'https://app-pc.kakaocdn.net/talk/win32/KakaoTalk_Setup.exe',
		header: 'last-modified',
	},
	replace: true,
});
